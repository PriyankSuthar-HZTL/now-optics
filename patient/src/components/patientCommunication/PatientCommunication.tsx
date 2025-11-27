import ActivityTable from "./activityTable/ActivityTable";
import commonStyle from "../../styles/Patient.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

const PatientCommunication = (props: { patientId: string }) => {
  const [getCommunicationPreference, getCommunicationLog, updatePreference] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.COMMUNICATION,
    })
  ) as boolean[];
  return (
    <div className={`cardSection ${commonStyle.patientPageContainer}`}>
      <div className={commonStyle.pageHeadingSection}>
        <h2 className={"iris_table_heading"}>Communication</h2>
      </div>
      <div>
        {getCommunicationLog && <ActivityTable patientId={props?.patientId} />}
        {/* NOTE: REMOVED AS PER TICKET [ADO- 5897] */}
        {/* {getCommunicationPreference && <PreferencesTable patientId={props?.patientId} updatePreference={updatePreference}/>} */}
      </div>
    </div>
  );
};

export default PatientCommunication;
