export interface Equipment {
  EQ_ID: number;
  CTR_CD: string;
  EQ_NAME: string;
  CONTROL_NO: string;
  SERIES_MODEL: string;
  MAKER: string;
  IMAGE_URL: string;
  STATUS: string;
  DEPARTMENT: string;
  LOCATION: string;
  CAL_PERIOD?: number;
  LAST_CAL_DATE?: string;
  NEXT_CAL_DATE?: string;
  STAMP_IMAGE_URL?: string;
  LAST_RESULT_FILE_URL?: string;
  INS_DATE: string;
  INS_EMPL: string;
  UPD_DATE: string;
  UPD_EMPL: string;
  id?: number;
}

export interface CalibrationHistory {
  CAL_ID: number;
  CTR_CD: string;
  EQ_ID: number;
  CAL_DATE: string;
  NEXT_CAL_DATE: string;
  CAL_PERIOD: number;
  STAMP_IMAGE_URL: string;
  RESULT_FILE_URL?: string;
  CAL_PERSON: string;
  REMARK: string;
  INS_DATE: string;
  INS_EMPL: string;
  UPD_DATE: string;
  UPD_EMPL: string;
  id?: number;
}

export interface CalibrationKpiData {
  totalCount: number;
  inUseCount: number;
  brokenCount: number;
  overdueCount: number;
  dueSoonCount: number;
  validCount: number;
}

export type UrgencyFilter = "ALL" | "OVERDUE" | "DUE_SOON" | "VALID" | "BROKEN";

export interface ImagePreviewState {
  isOpen: boolean;
  title: string;
  imageUrl: string;
}

export type CalibrationNotifyStage = "BEFORE_30D" | "LAST_DAY" | "OVERDUE_1D";

export interface CalibrationNotifyRecipient {
  ID?: number;
  CTR_CD?: string;
  EMPL_NO: string;
  FULL_NAME: string;
  SUBDEPTNAME: string;
  MAINDEPTNAME: string;
  SUBSCRIPTION_COUNT: number;
  INS_DATE?: string;
  INS_EMPL?: string;
}

export interface CalibrationNotifyEmployeeOption {
  EMPL_NO: string;
  FULL_NAME: string;
  SUBDEPTNAME: string;
  MAINDEPTNAME: string;
  SUBSCRIPTION_COUNT: number;
}

export interface CalibrationNotifyLogItem {
  LOG_ID: number;
  EQ_ID: number;
  EQ_NAME: string;
  CONTROL_NO: string;
  NEXT_CAL_DATE: string;
  STAGE: CalibrationNotifyStage;
  EMPL_NO: string;
  FULL_NAME: string;
  SENT_DATE: string;
  SENT_AT: string;
  TITLE: string;
  BODY: string;
  STATUS: "SENT" | "NO_SUBSCRIPTION" | "FAILED";
  SUBSCRIPTION_COUNT: number;
  ERROR_MSG?: string | null;
}

export interface CalibrationNotifyMeta {
  runHour: number;
  lastScanAt: string | null;
  due30Count: number;
  lastDayCount: number;
  overdue1dCount: number;
}

export interface CalibrationScanSummary {
  status: string;
  ctrCds: string[];
  matchedEquipments: number;
  pendingDeliveries: number;
  sent: number;
  noSubscription: number;
  failed: number;
  skippedAlreadySent: number;
}
