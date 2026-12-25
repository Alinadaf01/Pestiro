export type WholesaleStatus =
  "NEW" | "CONTACTED" | "NEGOTIATING" | "CLOSED" | "REJECTED";

export interface AdminWholesaleRequest {
  id: string;
  fullName: string;
  businessName: string;
  phone: string;
  city: string;
  volumeRange: string;
  notes: string;
  status: WholesaleStatus;
  statusDisplay: string;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export const WHOLESALE_STATUS_LABELS: Record<WholesaleStatus, string> = {
  NEW: "تازه",
  CONTACTED: "تماس گرفته شد",
  NEGOTIATING: "در حال مذاکره",
  CLOSED: "بسته شد",
  REJECTED: "رد شد",
};
