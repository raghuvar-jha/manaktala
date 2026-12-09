import {
  DepartmentPage,
  departmentMetadata,
} from "@/components/pages/DepartmentPage";

export const generateMetadata = () => departmentMetadata("maternity");

export default function MaternityPage() {
  return <DepartmentPage department="maternity" />;
}
