"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User } from "@/types";
import TableEditAction from "./table-action-edit";
import TableDeleteAction from "./table-action-delete";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import { useState } from "react";
import { Search, Funnel } from "lucide-react";
import EditUserDialog from "@/app/(root)/profile/edit-user-details-dialog";

const DashboardAllUsers = ({ users }: { users: User[] }) => {
  const [search, setSearch] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const filteredUser = (users ?? []).filter((user) => {
    const query = search.toLowerCase();
    const matchesSearch =
      user.name?.toLowerCase().includes(query) ||
      user.username?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query);

    const matchesRole =
      roleFilter === "all" || user?.role?.toLowerCase() === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users</CardTitle>
        <CardDescription>List of all the current users</CardDescription>
        <div className="flex items-center mt-5 gap-3">
          <InputGroup className="max-w-xs">
            <InputGroupInput
              type="search"
              value={search}
              className="max-sm:text-xs"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, username and email"
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
          <span>Filter by role</span>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Role</SelectLabel>
                <SelectItem value="all">all</SelectItem>
                <SelectItem value="user">user</SelectItem>
                <SelectItem value="admin">admin</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead> ID </TableHead>
              <TableHead> NAME </TableHead>
              <TableHead> USERNAME </TableHead>
              <TableHead> EMAIL </TableHead>
              <TableHead> ROLE </TableHead>
              <TableHead> ACTIONS </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUser.map((user: User) => (
              <TableRow key={user._id.toString()}>
                <TableCell className="truncate">
                  {user._id.toString()}
                </TableCell>
                <TableCell> {user.name ?? "undefined user"} </TableCell>
                <TableCell> {user.username ?? "no_username"} </TableCell>
                <TableCell> {user.email ?? "no_email"} </TableCell>
                <TableCell>
                  <Badge
                    variant={user.role === "admin" ? "secondary" : "outline"}
                  >
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-x-2">
                    <EditUserDialog user={user} type="dashboard" />
                    <TableDeleteAction userId={user._id.toString()} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default DashboardAllUsers;
