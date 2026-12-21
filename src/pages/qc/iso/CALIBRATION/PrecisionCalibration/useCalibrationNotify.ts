import { useState, useEffect, useCallback } from "react";
import Swal from "sweetalert2";
import { generalQuery } from "../../../../../api/Api";
import {
  CalibrationNotifyRecipient,
  CalibrationNotifyEmployeeOption,
  CalibrationNotifyLogItem,
  CalibrationNotifyMeta,
} from "./calibrationTypes";

const DEFAULT_META: CalibrationNotifyMeta = {
  runHour: 8,
  lastScanAt: null,
  due30Count: 0,
  lastDayCount: 0,
  overdue1dCount: 0,
};

export const useCalibrationNotify = () => {
  const [openNotifyModal, setOpenNotifyModal] = useState(false);
  const [recipients, setRecipients] = useState<CalibrationNotifyRecipient[]>([]);
  const [notifyMeta, setNotifyMeta] = useState<CalibrationNotifyMeta>(DEFAULT_META);
  const [employeeOptions, setEmployeeOptions] = useState<CalibrationNotifyEmployeeOption[]>([]);
  const [notifyLogs, setNotifyLogs] = useState<CalibrationNotifyLogItem[]>([]);
  const [isLoadingNotify, setIsLoadingNotify] = useState(false);
  const [isSavingNotify, setIsSavingNotify] = useState(false);
  const [isScanningNow, setIsScanningNow] = useState(false);
  const [testingEmplNo, setTestingEmplNo] = useState<string | null>(null);

  const loadRecipients = useCallback(async () => {
    try {
      const res = await generalQuery("qc_cal_get_notify_recipients", {});
      if (res.data?.tk_status === "OK") {
        setRecipients(Array.isArray(res.data.data) ? res.data.data : []);
        if (res.data.meta) {
          setNotifyMeta({ ...DEFAULT_META, ...res.data.meta });
        }
      }
    } catch (err) {
      console.error("Error loading calibration notify recipients:", err);
    }
  }, []);

  const loadEmployeeOptions = useCallback(async (keyword = "") => {
    try {
      const res = await generalQuery("qc_cal_search_notify_employees", { KEYWORD: keyword });
      if (res.data?.tk_status === "OK") {
        setEmployeeOptions(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (err) {
      console.error("Error loading employee options:", err);
    }
  }, []);

  const refreshNotifyLogs = useCallback(async () => {
    try {
      const res = await generalQuery("qc_cal_get_notify_logs", {});
      if (res.data?.tk_status === "OK") {
        setNotifyLogs(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (err) {
      console.error("Error loading calibration notify logs:", err);
    }
  }, []);

  // Tải số lượng người nhận ngay khi vào màn hình Calibration để hiển thị trên nút toolbar.
  useEffect(() => {
    loadRecipients();
  }, [loadRecipients]);

  const handleOpenNotifyModal = useCallback(async () => {
    setOpenNotifyModal(true);
    setIsLoadingNotify(true);
    try {
      await Promise.all([loadRecipients(), loadEmployeeOptions(""), refreshNotifyLogs()]);
    } finally {
      setIsLoadingNotify(false);
    }
  }, [loadRecipients, loadEmployeeOptions, refreshNotifyLogs]);

  const handleCloseNotifyModal = useCallback(() => {
    setOpenNotifyModal(false);
  }, []);

  const handleSaveRecipients = useCallback(async (emplNos: string[]) => {
    setIsSavingNotify(true);
    try {
      const res = await generalQuery("qc_cal_save_notify_recipients", { EMPL_NOS: emplNos });
      if (res.data?.tk_status === "OK") {
        setRecipients(Array.isArray(res.data.data) ? res.data.data : []);
        Swal.fire(
          "Thành công",
          res.data.message || "Đã lưu danh sách nhân viên nhận cảnh báo Push.",
          "success"
        );
        return true;
      }
      Swal.fire("Lỗi", res.data?.message || "Không thể lưu danh sách người nhận.", "error");
      return false;
    } catch (err) {
      console.error("Error saving notify recipients:", err);
      Swal.fire("Lỗi", "Có lỗi xảy ra khi lưu cấu hình thông báo.", "error");
      return false;
    } finally {
      setIsSavingNotify(false);
    }
  }, []);

  const handleRunScanNow = useCallback(async () => {
    const confirm = await Swal.fire({
      title: "Quét & gửi cảnh báo hôm nay?",
      text: "Hệ thống sẽ kiểm tra các thiết bị ở mốc 30 ngày, ngày cuối hạn và quá hạn 1 ngày, sau đó gửi Push cho các nhân viên chưa được thông báo.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Chạy quét ngay",
      cancelButtonText: "Hủy",
    });
    if (!confirm.isConfirmed) return;

    setIsScanningNow(true);
    try {
      const res = await generalQuery("qc_cal_run_notify_scan", {});
      if (res.data?.tk_status === "OK") {
        Swal.fire("Hoàn tất quét cảnh báo", res.data.message || "Đã hoàn tất lượt quét.", "success");
        await Promise.all([loadRecipients(), refreshNotifyLogs()]);
      } else {
        Swal.fire("Lỗi", res.data?.message || "Quét cảnh báo thất bại.", "error");
      }
    } catch (err) {
      console.error("Error running calibration scan:", err);
      Swal.fire("Lỗi", "Không thể thực hiện quét cảnh báo.", "error");
    } finally {
      setIsScanningNow(false);
    }
  }, [loadRecipients, refreshNotifyLogs]);

  const handleSendTestPush = useCallback(async (emplNo: string) => {
    setTestingEmplNo(emplNo);
    try {
      const res = await generalQuery("qc_cal_send_test_notify", { EMPL_NO: emplNo });
      if (res.data?.tk_status === "OK") {
        Swal.fire("Đã gửi thử", res.data.message || `Đã gửi Push thử nghiệm tới ${emplNo}.`, "success");
      } else {
        Swal.fire("Không gửi được", res.data?.message || "Nhân viên chưa bật Push Notification.", "warning");
      }
    } catch (err) {
      console.error("Error sending test push:", err);
      Swal.fire("Lỗi", "Không thể gửi thông báo thử nghiệm.", "error");
    } finally {
      setTestingEmplNo(null);
    }
  }, []);

  return {
    openNotifyModal,
    recipients,
    notifyMeta,
    employeeOptions,
    notifyLogs,
    isLoadingNotify,
    isSavingNotify,
    isScanningNow,
    testingEmplNo,
    handleOpenNotifyModal,
    handleCloseNotifyModal,
    handleSaveRecipients,
    handleRunScanNow,
    handleSendTestPush,
    refreshNotifyLogs,
  };
};
