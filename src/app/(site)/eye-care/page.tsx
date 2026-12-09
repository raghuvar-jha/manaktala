import {
  DepartmentPage,
  departmentMetadata,
} from "@/components/pages/DepartmentPage";

export const generateMetadata = () => departmentMetadata("eye");

export default function EyeCarePage() {
  return <DepartmentPage department="eye" />;
}
