import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Modal } from "@/components/ui/Modal";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/Stateviews";
import { Pagination } from "@/components/ui/Pagination";
import { listWholesaleRequests, updateWholesaleRequest } from "@/lib/api";
import { formatJalaliDateTime } from "@/lib/formatters";
import { useQueryFilters } from "@/lib/useQueryFilters";
import { useToast } from "@/lib/ToastContext";
import {
  WHOLESALE_STATUS_LABELS,
  type AdminWholesaleRequest,
  type WholesaleStatus,
} from "@/types/wholesale";

const PAGE_SIZE = 12;

const STATUS_TONE: Record<
  WholesaleStatus,
  "brand" | "warning" | "success" | "danger" | "neutral"
> = {
  NEW: "brand",
  CONTACTED: "neutral",
  NEGOTIATING: "warning",
  CLOSED: "success",
  REJECTED: "danger",
};

/** PESTIRO — requests from the storefront's wholesale form (/wholesale). */
export default function WholesalePage() {
  const [filters, setFilters] = useQueryFilters({
    page: "1",
    status: "",
    search: "",
  });
  const page = Number(filters.page) || 1;
  const [selected, setSelected] = useState<AdminWholesaleRequest | null>(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["wholesale", filters],
    queryFn: () =>
      listWholesaleRequests({
        page,
        pageSize: PAGE_SIZE,
        status: filters.status || undefined,
        search: filters.search || undefined,
      }),
  });
  const rows = data?.results ?? [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="همکاری عمده"
        description="درخواست‌های فرم همکاری عمده‌ی سایت؛ وضعیت پیگیری و یادداشت داخلی هر درخواست را این‌جا ثبت کنید."
      />

      <section className="glass-card overflow-hidden p-0">
        <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-6 py-4">
          <Select
            className="w-auto"
            value={filters.status}
            onChange={(e) => setFilters({ status: e.target.value, page: "1" })}
            aria-label="فیلتر وضعیت"
          >
            <option value="">همه‌ی وضعیت‌ها</option>
            {Object.entries(WHOLESALE_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          <Input
            className="w-64 max-w-full"
            placeholder="جست‌وجوی نام، کسب‌وکار، شهر یا تلفن"
            defaultValue={filters.search}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                setFilters({ search: e.currentTarget.value, page: "1" });
            }}
            aria-label="جست‌وجو"
          />
        </div>

        {isError ? (
          <ErrorState
            description="دریافت درخواست‌ها ناموفق بود."
            onRetry={() => refetch()}
          />
        ) : !isPending && rows.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="درخواستی یافت نشد"
            description="هنوز درخواستی از فرم همکاری عمده‌ی سایت نرسیده است."
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] text-start text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06] text-[11px] text-slate-500">
                    <th className="px-6 py-3 font-medium">متقاضی</th>
                    <th className="px-4 py-3 font-medium">شهر</th>
                    <th className="px-4 py-3 font-medium">حجم تقریبی</th>
                    <th className="px-4 py-3 font-medium">تاریخ</th>
                    <th className="px-4 py-3 font-medium">وضعیت</th>
                  </tr>
                </thead>
                {isPending ? (
                  <TableSkeleton rows={6} cols={5} />
                ) : (
                  <tbody className="divide-y divide-white/[0.04]">
                    {rows.map((r) => (
                      <tr
                        key={r.id}
                        className="cursor-pointer transition-colors hover:bg-white/[0.02]"
                        onClick={() => setSelected(r)}
                      >
                        <td className="px-6 py-3">
                          <p className="m-0 font-semibold text-white">
                            {r.businessName}
                          </p>
                          <p className="m-0 text-[11px] text-slate-500">
                            {r.fullName} · <span dir="ltr">{r.phone}</span>
                          </p>
                        </td>
                        <td className="px-4 py-3 text-slate-300">{r.city}</td>
                        <td className="px-4 py-3 text-slate-300">
                          {r.volumeRange}
                        </td>
                        <td className="px-4 py-3 text-slate-400">
                          {formatJalaliDateTime(r.createdAt)}
                        </td>
                        <td className="px-4 py-3">
                          <Chip tone={STATUS_TONE[r.status]} dot>
                            {WHOLESALE_STATUS_LABELS[r.status]}
                          </Chip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>
            {data && (
              <Pagination
                page={page}
                pageSize={PAGE_SIZE}
                count={data.count}
                onPageChange={(p) => setFilters({ page: String(p) })}
              />
            )}
          </>
        )}
      </section>

      <WholesaleDetailModal
        request={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

function WholesaleDetailModal({
  request,
  onClose,
}: {
  request: AdminWholesaleRequest | null;
  onClose: () => void;
}) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<WholesaleStatus>("NEW");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (request) {
      setStatus(request.status);
      setNote(request.adminNote);
    }
  }, [request]);

  const save = useMutation({
    mutationFn: () =>
      updateWholesaleRequest(request!.id, { status, adminNote: note }),
    onSuccess: () => {
      toast.showSuccess("درخواست به‌روز شد.");
      void queryClient.invalidateQueries({ queryKey: ["wholesale"] });
      onClose();
    },
    onError: (err) =>
      toast.showError(err instanceof Error ? err.message : "ذخیره ناموفق بود."),
  });

  return (
    <Modal
      open={!!request}
      onClose={onClose}
      title={request ? request.businessName : ""}
      widthClass="max-w-xl"
    >
      {request ? (
        <div className="flex flex-col gap-5">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div>
              <dt className="text-[11px] text-slate-500">نام و نام خانوادگی</dt>
              <dd className="m-0 font-semibold text-white">
                {request.fullName}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">شماره تماس</dt>
              <dd className="m-0 font-semibold text-white" dir="ltr">
                <a href={`tel:${request.phone}`}>{request.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">شهر محل فعالیت</dt>
              <dd className="m-0 text-slate-300">{request.city}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-slate-500">حجم تقریبی</dt>
              <dd className="m-0 text-slate-300">{request.volumeRange}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] text-slate-500">توضیحات متقاضی</dt>
              <dd className="m-0 whitespace-pre-line text-slate-300">
                {request.notes || "—"}
              </dd>
            </div>
          </dl>
          <Field label="وضعیت پیگیری" htmlFor="w-status">
            <Select
              id="w-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as WholesaleStatus)}
            >
              {Object.entries(WHOLESALE_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            label="یادداشت داخلی"
            htmlFor="w-note"
            hint="فقط کارکنان می‌بینند."
          >
            <Textarea
              id="w-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </Field>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" type="button" onClick={onClose}>
              انصراف
            </Button>
            <Button
              type="button"
              disabled={save.isPending}
              onClick={() => save.mutate()}
            >
              {save.isPending ? "در حال ذخیره…" : "ذخیره"}
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
