import { useEffect } from "react";
import "./ISO.scss";
import RNR from "./RNR/RNR";
import AUDIT from "./AUDIT/AUDIT";
import ALLDOC from "./DOCUMENT/ALLDOC";
import MyTabs from "../../../components/MyTab/MyTab";
import { getCompany } from "../../../api/Api";
import CALIBRATION from "./CALIBRATION/CALIBRATION";
import AUDIT_HISTORY from "./AUDIT/AUDIT_HISTORY";
const ISO = () => {
  useEffect(() => {}, []);
  const tabParam = new URLSearchParams(window.location.search).get("tab");
  const isCMS = getCompany() === "CMS";
  const defaultActiveTab =
    tabParam === "calibration" ? (isCMS ? 3 : 1) : 0;
  return (
    <div className="iso">
      <MyTabs defaultActiveTab={defaultActiveTab}>
        {(getCompany() ==='CMS') && <MyTabs.Tab title="TEST">
          <div className="rnr">
            <RNR />
          </div>
        </MyTabs.Tab>}
        {(getCompany() ==='CMS') && <MyTabs.Tab title="SELF AUDIT">
          <div className="audit">
            <AUDIT />
          </div>
        </MyTabs.Tab>}
        <MyTabs.Tab title="AUDIT HISTORY">
          <div className="audit">
           <AUDIT_HISTORY/>
          </div>
        </MyTabs.Tab>
        <MyTabs.Tab title="QUẢN LÝ HIỆU CHUẨN">
          <div className="calibration-tab">
           <CALIBRATION/>
          </div>
        </MyTabs.Tab>
        {(getCompany() ==='CMS') && <MyTabs.Tab title="DOCUMENT">
          <div className="audit">
            <ALLDOC />
          </div>
        </MyTabs.Tab>}
      </MyTabs>
    </div>
  );
};
export default ISO;