import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Tabs,
  Tab,
  Autocomplete,
  TextField,
  CircularProgress,
} from "@mui/material";
import {
  AiOutlineClose,
  AiOutlineSave,
  AiOutlineBell,
  AiOutlineDelete,
  AiOutlineReload,
  AiOutlineSend,
} from "react-icons/ai";
import {
  CalibrationNotifyRecipient,
  CalibrationNotifyEmployeeOption,
  CalibrationNotifyLogItem,
  CalibrationNotifyMeta,
  CalibrationNotifyStage,
} from "./calibrationTypes";

interface CalibrationNotifyModalProps {
  open: boolean;
  recipients: CalibrationNotifyRecipient[];
  meta: CalibrationNotifyMeta;
  employeeOptions: CalibrationNotifyEmployeeOption[];
  logs: CalibrationNotifyLogItem[];
  isLoading: boolean;
  isSaving: boolean;
  isScanning: boolean;
  testingEmplNo: string | null;
  onClose: () => void;
  onSave: (emplNos: string[]) => Promise<boolean>;
  onRunScanNow: () => Promise<void>;
  onSendTestPush: (emplNo: string) => Promise<void>;
  onRefreshLogs: () => Promise<void>;
}

const STAGE_LABEL_MAP: Record<CalibrationNotifyStage, { label: string; className: string }> = {
  BEFORE_30D: { label: "Còn 30 ngày", className: "stage-before30" },
  LAST_DAY: { label: "Ngày cuối hạn", className: "stage-lastday" },
  OVERDUE_1D: { label: "Quá hạn 1 ngày", className: "stage-overdue" },
};

const STATUS_LABEL_MAP: Record<string, { label: string; className: string }> = {
  SENT: { label: "Đã gửi", className: "status-sent" },
  NO_SUBSCRIPTION: { label: "Chưa bật Push", className: "status-nosub" },
  FAILED: { label: "Lỗi gửi", className: "status-failed" },
};

export const CalibrationNotifyModal: React.FC<CalibrationNotifyModalProps> = React.memo(
  ({
    open,
    recipients,
    meta,
    employeeOptions,
    logs,
    isLoading,
    isSaving,
    isScanning,
    testingEmplNo,
    onClose,
    onSave,
    onRunScanNow,
    onSendTestPush,
    onRefreshLogs,
  }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [draftList, setDraftList] = useState<CalibrationNotifyRecipient[]>([]);
    const [selectedOption, setSelectedOption] = useState<CalibrationNotifyEmployeeOption | null>(null);

    useEffect(() => {
      if (open) {
        setDraftList(recipients);
        setSelectedOption(null);
      }
    }, [open, recipients]);

    const draftEmplSet = useMemo(
      () => new Set(draftList.map((r) => r.EMPL_NO.toUpperCase())),
      [draftList]
    );

    const availableOptions = useMemo(
      () => employeeOptions.filter((opt) => !draftEmplSet.has(opt.EMPL_NO.toUpperCase())),
      [employeeOptions, draftEmplSet]
    );

    const noSubCount = useMemo(
      () => draftList.filter((r) => Number(r.SUBSCRIPTION_COUNT || 0) <= 0).length,
      [draftList]
    );

    const handleAddEmployee = useCallback(
      (_: React.SyntheticEvent, value: CalibrationNotifyEmployeeOption | null) => {
        if (!value) return;
        const emplNo = value.EMPL_NO.trim().toUpperCase();
        setDraftList((prev) => {
          if (prev.some((item) => item.EMPL_NO.toUpperCase() === emplNo)) return prev;
          return [
            ...prev,
            {
              EMPL_NO: emplNo,
              FULL_NAME: value.FULL_NAME,
              SUBDEPTNAME: value.SUBDEPTNAME,
              MAINDEPTNAME: value.MAINDEPTNAME,
              SUBSCRIPTION_COUNT: value.SUBSCRIPTION_COUNT || 0,
            },
          ];
        });
        setSelectedOption(null);
      },
      []
    );

    const handleRemoveEmployee = useCallback((emplNo: string) => {
      setDraftList((prev) => prev.filter((item) => item.EMPL_NO !== emplNo));
    }, []);

    const handleSaveClick = useCallback(async () => {
      await onSave(draftList.map((r) => r.EMPL_NO));
    }, [draftList, onSave]);

    const runHourText = `${String(meta.runHour ?? 8).padStart(2, "0")}:00`;

    return (
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        className="pc-dialog-custom pc-notify-modal"
      >
        <DialogTitle>
          <span className="notify-modal-title">
            <AiOutlineBell size={18} className="notify-title-icon" />
            <span>Cấu Hình Push Notification Cảnh Báo Hiệu Chuẩn</span>
          </span>
          <IconButton size="small" onClick={onClose} disabled={isSaving || isScanning}>
            <AiOutlineClose size={16} />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {/* Banner quy tắc tự động */}
          <div className="notify-rule-banner">
            <div className="rule-desc">
              <b>Tự động quét ngầm mỗi ngày từ {runHourText}</b> cho toàn bộ thiết bị đang sử dụng.
              Gửi <b>1 lần</b> cho mỗi nhân viên tại 3 thời điểm trên mỗi chu kỳ hạn:
              {meta.lastScanAt && (
                <span className="rule-last-scan"> · Quét gần nhất: {meta.lastScanAt}</span>
              )}
            </div>
            <div className="rule-stage-chips">
              <span className="stage-chip before30">
                Còn đúng 30 ngày: <b>{meta.due30Count}</b> TB
              </span>
              <span className="stage-chip lastday">
                Ngày cuối hạn: <b>{meta.lastDayCount}</b> TB
              </span>
              <span className="stage-chip overdue">
                Quá hạn 1 ngày: <b>{meta.overdue1dCount}</b> TB
              </span>
            </div>
          </div>

          <Tabs
            value={activeTab}
            onChange={(_, next) => setActiveTab(next)}
            className="notify-tabs"
          >
            <Tab label={`Người nhận thông báo (${draftList.length})`} />
            <Tab label={`Lịch sử đã gửi (${logs.length})`} />
          </Tabs>

          {isLoading ? (
            <div className="notify-loading-box">
              <CircularProgress size={22} />
              <span>Đang tải dữ liệu thông báo...</span>
            </div>
          ) : activeTab === 0 ? (
            <div className="notify-tab-panel">
              <div className="notify-add-row">
                <Autocomplete
                  size="small"
                  fullWidth
                  options={availableOptions}
                  value={selectedOption}
                  onChange={handleAddEmployee}
                  getOptionLabel={(opt) =>
                    `${opt.EMPL_NO} - ${opt.FULL_NAME}${opt.SUBDEPTNAME ? ` (${opt.SUBDEPTNAME})` : ""}`
                  }
                  renderOption={(props, opt) => (
                    <li {...props} key={opt.EMPL_NO} className="notify-emp-option">
                      <div className="emp-opt-main">
                        <span className="emp-opt-no">{opt.EMPL_NO}</span>
                        <span className="emp-opt-name">{opt.FULL_NAME}</span>
                        {opt.SUBDEPTNAME && (
                          <span className="emp-opt-dept">{opt.SUBDEPTNAME}</span>
                        )}
                      </div>
                      <span
                        className={`push-badge ${opt.SUBSCRIPTION_COUNT > 0 ? "is-on" : "is-off"}`}
                      >
                        {opt.SUBSCRIPTION_COUNT > 0
                          ? `Push (${opt.SUBSCRIPTION_COUNT})`
                          : "Chưa bật"}
                      </span>
                    </li>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Tìm và chọn nhân viên nhận thông báo (EMPL_NO / Tên / Phòng ban)"
                      placeholder="Nhập mã NV hoặc tên nhân viên để thêm..."
                    />
                  )}
                  noOptionsText="Không tìm thấy nhân viên phù hợp"
                />
              </div>

              {noSubCount > 0 && (
                <div className="notify-warning-note">
                  Có <b>{noSubCount}</b> nhân viên chưa đăng ký Push Notification trên trình duyệt/điện
                  thoại. Các nhân viên này cần đăng nhập ERP và cho phép thông báo để nhận cảnh báo.
                </div>
              )}

              <div className="notify-table-wrap">
                {draftList.length === 0 ? (
                  <div className="notify-empty-box">
                    Chưa có nhân viên nào được chọn. Hãy tìm và thêm EMPL_NO ở ô phía trên.
                  </div>
                ) : (
                  <table className="notify-table">
                    <thead>
                      <tr>
                        <th>EMPL_NO</th>
                        <th>Họ và tên</th>
                        <th>Bộ phận</th>
                        <th>Trạng thái Push</th>
                        <th className="col-actions">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {draftList.map((emp) => {
                        const hasPush = Number(emp.SUBSCRIPTION_COUNT || 0) > 0;
                        const isTesting = testingEmplNo === emp.EMPL_NO;
                        return (
                          <tr key={emp.EMPL_NO}>
                            <td className="mono-cell">{emp.EMPL_NO}</td>
                            <td>{emp.FULL_NAME || "—"}</td>
                            <td>{emp.SUBDEPTNAME || emp.MAINDEPTNAME || "—"}</td>
                            <td>
                              <span className={`push-badge ${hasPush ? "is-on" : "is-off"}`}>
                                {hasPush
                                  ? `Đã bật Push (${emp.SUBSCRIPTION_COUNT} TB)`
                                  : "Chưa bật Push"}
                              </span>
                            </td>
                            <td className="col-actions">
                              <button
                                type="button"
                                className="btn-inline-test"
                                disabled={!hasPush || isTesting}
                                onClick={() => onSendTestPush(emp.EMPL_NO)}
                                title={
                                  hasPush
                                    ? `Gửi thông báo thử nghiệm tới ${emp.EMPL_NO}`
                                    : "Nhân viên chưa bật Push Notification"
                                }
                              >
                                <AiOutlineSend size={12} />
                                <span>{isTesting ? "Đang gửi..." : "Test"}</span>
                              </button>
                              <button
                                type="button"
                                className="btn-inline-remove"
                                onClick={() => handleRemoveEmployee(emp.EMPL_NO)}
                                title="Xóa khỏi danh sách"
                              >
                                <AiOutlineDelete size={14} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          ) : (
            <div className="notify-tab-panel">
              <div className="notify-log-toolbar">
                <span className="log-hint">
                  Hiển thị tối đa 200 lượt gửi gần nhất (mỗi thiết bị/chu kỳ/mốc gửi đúng 1 lần/nhân viên).
                </span>
                <button
                  type="button"
                  className="btn-refresh-log"
                  onClick={onRefreshLogs}
                >
                  <AiOutlineReload size={13} />
                  <span>Làm mới</span>
                </button>
              </div>
              <div className="notify-table-wrap">
                {logs.length === 0 ? (
                  <div className="notify-empty-box">Chưa có lịch sử gửi thông báo nào.</div>
                ) : (
                  <table className="notify-table">
                    <thead>
                      <tr>
                        <th>Thời gian gửi</th>
                        <th>Mốc</th>
                        <th>Thiết bị</th>
                        <th>Hạn HC</th>
                        <th>Người nhận</th>
                        <th>Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {logs.map((item) => {
                        const stageMeta = STAGE_LABEL_MAP[item.STAGE] || {
                          label: item.STAGE,
                          className: "",
                        };
                        const statusMeta = STATUS_LABEL_MAP[item.STATUS] || {
                          label: item.STATUS,
                          className: "",
                        };
                        return (
                          <tr key={item.LOG_ID}>
                            <td className="mono-cell">{item.SENT_AT}</td>
                            <td>
                              <span className={`log-stage-badge ${stageMeta.className}`}>
                                {stageMeta.label}
                              </span>
                            </td>
                            <td>
                              <b>{item.CONTROL_NO || `ID ${item.EQ_ID}`}</b>
                              {item.EQ_NAME ? ` - ${item.EQ_NAME}` : ""}
                            </td>
                            <td className="mono-cell">{item.NEXT_CAL_DATE}</td>
                            <td>
                              <span className="mono-cell">{item.EMPL_NO}</span>
                              {item.FULL_NAME ? ` · ${item.FULL_NAME}` : ""}
                            </td>
                            <td>
                              <span
                                className={`log-status-badge ${statusMeta.className}`}
                                title={item.ERROR_MSG || ""}
                              >
                                {statusMeta.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </DialogContent>

        <DialogActions className="notify-modal-actions">
          <Button
            onClick={onRunScanNow}
            variant="outlined"
            color="warning"
            size="small"
            disabled={isScanning || isSaving || isLoading}
            startIcon={<AiOutlineBell />}
          >
            {isScanning ? "Đang quét..." : "Quét & Gửi Hôm Nay"}
          </Button>
          <div className="notify-actions-right">
            <Button onClick={onClose} color="inherit" size="small" disabled={isSaving}>
              Đóng
            </Button>
            <Button
              onClick={handleSaveClick}
              variant="contained"
              color="primary"
              size="small"
              disabled={isSaving || isLoading}
              startIcon={<AiOutlineSave />}
            >
              {isSaving ? "Đang lưu..." : "Lưu Cấu Hình"}
            </Button>
          </div>
        </DialogActions>
      </Dialog>
    );
  }
);
