"""Convert a .dc.html design file body into a presentational TSX component."""
import re, sys, json, html

VOID = {"br","img","input","meta","link","hr","source","path","circle","rect","ellipse","line","polyline","polygon","stop","use"}
ROUTES = {
 "Home.dc.html":"/","Shop.dc.html":"/products","Product-Akbari.dc.html":"/products/akbari",
 "Product-AhmadAghaei.dc.html":"/products/ahmad-aghaei","Product-KallehGhouchi.dc.html":"/products/kalleh-ghouchi",
 "Cart.dc.html":"/cart","Login.dc.html":"/login","Checkout.dc.html":"/checkout","OrderStatus.dc.html":"/orders",
 "OrderFailed.dc.html":"/orders","Account.dc.html":"/account","TrackOrder.dc.html":"/track-order","About.dc.html":"/about",
 "Wholesale.dc.html":"/wholesale","Contact.dc.html":"/contact","FAQ.dc.html":"/faq","Legal.dc.html":"/legal","NotFound.dc.html":"/",
 "Sitemap.dc.html":"/",
}
ATTR = {"class":"className","for":"htmlFor","tabindex":"tabIndex","readonly":"readOnly","maxlength":"maxLength",
 "minlength":"minLength","inputmode":"inputMode","autocomplete":"autoComplete","colspan":"colSpan","rowspan":"rowSpan",
 "datetime":"dateTime","srcset":"srcSet","fetchpriority":"fetchPriority","enterkeyhint":"enterKeyHint","spellcheck":"spellCheck",
 "novalidate":"noValidate","autofocus":"autoFocus","crossorigin":"crossOrigin","viewbox":"viewBox","onclick":"onClick",
 "oninput":"onInput","onchange":"onChange","onsubmit":"onSubmit","onkeydown":"onKeyDown","onpaste":"onPaste","value":"value",
 "checked":"checked","selected":"selected","disabled":"disabled","required":"required","hidden":"hidden","open":"open",
 "allowfullscreen":"allowFullScreen","frameborder":"frameBorder","decoding":"decoding","loading":"loading"}

tok_re = re.compile(r"<!--.*?-->|<(/?)([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>]+))?)*)\s*(/?)>|([^<]+)", re.S)
attr_re = re.compile(r"([^\s=>/]+)(?:\s*=\s*(?:\"([^\"]*)\"|'([^']*)'|([^\s>]+)))?")

def parse(src):
    root = {"tag":"#root","attrs":[],"children":[]}
    stack=[root]
    for m in tok_re.finditer(src):
        if m.group(0).startswith("<!--"): continue
        if m.group(5) is not None:
            stack[-1]["children"].append(m.group(5)); continue
        close, tag, attrs, selfc = m.group(1), m.group(2), m.group(3), m.group(4)
        if close:
            # pop to matching
            for i in range(len(stack)-1,0,-1):
                if stack[i]["tag"]==tag:
                    del stack[i:]; break
            continue
        al=[]
        for am in attr_re.finditer(attrs or ""):
            val = am.group(2) if am.group(2) is not None else am.group(3) if am.group(3) is not None else am.group(4)
            al.append((am.group(1), val))
        node={"tag":tag,"attrs":al,"children":[]}
        stack[-1]["children"].append(node)
        if not selfc and tag.lower() not in VOID:
            stack.append(node)
    return root

def camel(p):
    if p.startswith("--"): return json.dumps(p)
    p=p.lower()
    if p.startswith("-webkit-"): p="Webkit-"+p[8:]
    parts=p.split("-")
    return parts[0]+"".join(x[:1].upper()+x[1:] for x in parts[1:])

def split_decls(s):
    out=[];depth=0;cur=""
    for ch in s:
        if ch=="(": depth+=1
        if ch==")": depth-=1
        if ch==";" and depth==0: out.append(cur);cur=""
        else: cur+=ch
    out.append(cur)
    return [x for x in out if x.strip()]

class Conv:
    def __init__(self): self.scope=[]; self.uses_link=False; self.uses_header=False; self.uses_footer=False
    def expr(self, e):
        e=e.strip()
        head=re.match(r"[A-Za-z_$][\w$]*", e)
        if head and head.group(0) in self.scope: return e
        if e in ("true","false","null"): return e
        if head: return "v."+e
        return e
    def interp(self, val):
        """string attr value possibly with {{}} -> jsx attr value"""
        parts=re.split(r"\{\{(.*?)\}\}", val)
        if len(parts)==1: return json.dumps(html.unescape(val), ensure_ascii=False)
        if len(parts)==3 and parts[0]=="" and parts[2]=="": return "{"+self.expr(parts[1])+"}"
        out="`"
        for i,p in enumerate(parts):
            if i%2: out+="${"+self.expr(p)+"}"
            else: out+=html.unescape(p).replace("\\","\\\\").replace("`","\\`").replace("${","\\${")
        return "{"+out+"`}"
    def style(self, val):
        if "{{" in val:
            m=re.fullmatch(r"\s*\{\{(.*?)\}\}\s*", val)
            if m: return "{css("+self.expr(m.group(1))+")}"
            return "{css("+self.interp(val)[1:-1]+")}"
        items=[]
        for d in split_decls(html.unescape(val)):
            if ":" not in d: continue
            k,v=d.split(":",1)
            items.append(f"{camel(k.strip())}: {json.dumps(v.strip(), ensure_ascii=False)}")
        body="{ "+", ".join(items)+" }"
        return "{"+body+(" as any" if '"--' in body else "")+"}"
    def text(self, t):
        parts=re.split(r"\{\{(.*?)\}\}", t)
        out=""
        for i,p in enumerate(parts):
            if i%2: out+="{"+self.expr(p)+"}"
            else:
                p=p.replace("{","&#123;").replace("}","&#125;")
                out+=p
        return out
    def node(self, n, svg=False):
        if isinstance(n,str): return self.text(n)
        tag=n["tag"]; A=dict(n["attrs"])
        if tag=="span" and A.get("class")=="phx" and len(n["children"])==1 and isinstance(n["children"][0],str) and "{{" not in n["children"][0]:
            label=html.unescape(n["children"][0])
            src=(self.scope[-1]+"?.slots ?? v.slots") if self.scope else "v.slots"
            return "{slot("+src+", "+json.dumps(label,ensure_ascii=False)+")}"
        if tag=="label" and "lbl" in (A.get("class") or ""):
            first=next((c for c in n["children"] if isinstance(c,str) and c.strip()),"")
            self.label=first.strip()
        if tag=="sc-if":
            inner="".join(self.node(c,svg) for c in n["children"])
            return "{"+self.expr(re.sub(r"^\{\{|\}\}$","",A["value"]))+" ? (<>"+inner+"</>) : null}"
        if tag=="sc-for":
            var=A.get("as","item")
            lst=self.expr(re.sub(r"^\{\{|\}\}$","",A["list"]))
            self.scope.append(var)
            inner="".join(self.node(c,svg) for c in n["children"])
            self.scope.pop()
            return "{("+lst+" ?? []).map(("+var+": any, i: number) => (<Fragment key={"+var+"?.key ?? i}>"+inner+"</Fragment>))}"
        if tag=="header" and "hfix" in A.get("class",""):
            self.uses_header=True; return "<SiteHeader />"
        if tag=="footer" and not self.scope:
            self.uses_footer=True; return "<SiteFooter />"
        is_svg = svg or tag=="svg"
        out_tag=tag
        attrs=[]
        href=A.get("href")
        if tag=="a" and href is not None and not href.startswith("#") and not href.startswith("http") and not href.startswith("mailto") and not href.startswith("tel"):
            out_tag="Link"; self.uses_link=True
        for k,val in n["attrs"]:
            lk=k.lower()
            if lk.startswith("hint-"): continue
            if lk=="style":
                attrs.append("style="+self.style(val or "")); continue
            if lk=="href" and val is not None and "{{" not in val:
                base=val.split("#")[0].split("?")[0]
                if base in ROUTES:
                    frag=val[len(base):]
                    attrs.append("href="+json.dumps(ROUTES[base]+frag)); continue
            if lk=="src" and val and val.startswith("assets/"):
                attrs.append("src="+json.dumps("/design/"+val[7:])); continue
            if lk in ATTR: name=ATTR[lk]
            elif lk.startswith("aria-") or lk.startswith("data-"): name=lk
            elif is_svg and "-" in lk: name=camel(lk)
            elif lk.startswith("on"): name="on"+lk[2:3].upper()+lk[3:]
            else: name=k
            if lk=="ref": name="ref"
            if tag in ("input","textarea","select") and lk=="value" and (val is None or "{{" not in val): name="defaultValue"
            if tag=="input" and lk=="checked" and (val is None or "{{" not in val): name="defaultChecked"
            if tag=="option" and lk=="selected": continue
            if val is None:
                attrs.append(name); continue
            if name in ("maxLength","minLength","tabIndex","colSpan","rowSpan") and val.isdigit():
                attrs.append(f"{name}={{{val}}}"); continue
            attrs.append(f"{name}={self.interp(val)}")
        if tag in ("input","textarea","select") and getattr(self,"label",None) and "data-field" not in A:
            attrs.append("data-field="+json.dumps(self.label,ensure_ascii=False)); self.label=None
        kids="".join(self.node(c,is_svg) for c in n["children"])
        if tag=="textarea" and kids.strip():
            attrs.append("defaultValue="+json.dumps(html.unescape(kids)))
            kids=""
        a=(" "+" ".join(attrs)) if attrs else ""
        if tag.lower() in VOID or not kids:
            return f"<{out_tag}{a} />"
        return f"<{out_tag}{a}>{kids}</{out_tag}>"

def convert(path, name):
    s=open(path,encoding="utf-8").read()
    body=s[s.index("</helmet>")+9:s.index("</x-dc>")]
    tree=parse(body)
    c=Conv()
    jsx="".join(c.node(ch) for ch in tree["children"] if not (isinstance(ch,str) and not ch.strip()))
    imports=['/* eslint-disable */', '// Generated from the PESTIRO design file '+path.split("/")[-1]+' by tools/dc2tsx.py — edit the design and regenerate, or edit by hand.', 'import { Fragment } from "react";']
    if c.uses_link: imports.append('import Link from "next/link";')
    if c.uses_header: imports.append('import { SiteHeader } from "@/components/shell/SiteHeader";')
    if c.uses_footer: imports.append('import { SiteFooter } from "@/components/shell/SiteFooter";')
    imports.append('import { css, slot } from "@/lib/css";')
    return "\n".join(imports)+f"\n\nexport function {name}({{ v }}: {{ v: any }}) {{\n  return (<>{jsx}</>);\n}}\n"

if __name__=="__main__":
    print(convert(sys.argv[1], sys.argv[2]))
