import styles from "./VTOComponents.module.scss";

export const VTOLoader = (): JSX.Element => (
    <div className={styles["loader-container"]}>
        <div className={styles.loader} />
    </div>
);

VTOLoader.displayName = "VTOLoader";
