import { Paper, type MantineShadow } from "@mantine/core";

import styles from "./styles.module.css";

interface IProps {
  children: React.ReactNode;
  shadow?: MantineShadow;
}

const UiPaper = (props: IProps) => {
  const { children, shadow = "md" } = props;

  return (
    <Paper shadow={shadow} radius="xl" p="xl" className={styles.wrapper}>
      {children}
    </Paper>
  );
};

export default UiPaper;
