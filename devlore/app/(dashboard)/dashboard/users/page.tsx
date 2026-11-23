import { getAllUsers } from "@/lib/actions/user.action";
import DashboardAllUsers from "@/components/dashboard/users/dashboard-all-users";
import { User } from "@/types";
import { convertToPlainJSON } from "@/lib/utils";

const DashboardUsersPage = async () => {
  const rawUsers = (await getAllUsers()).users ?? [];
  const users = convertToPlainJSON(rawUsers);
  return (
    <div className="px-3 mt-5">
      <DashboardAllUsers users={users} />
    </div>
  );
};

export default DashboardUsersPage;
