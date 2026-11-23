"use client";

import {
  Dialog,
  DialogClose,
  DialogHeader,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Button } from "@/components/ui/button";
import { SquarePen } from "lucide-react";
import { updateUserSchema } from "@/lib/zod/validator";
import { Spinner } from "@/components/ui/spinner";
import { User } from "@/types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUser } from "@/lib/actions/user.action";
import { toast } from "sonner";
import { getSession, useSession } from "@/lib/auth-client";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const EditUserDialog = ({
  user,
  type = "default",
}: {
  user: User;
  type?: "default" | "dashboard";
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const session = useSession();
  const isAdmin = session.data?.user.role === "admin";
  const form = useForm<z.infer<typeof updateUserSchema>>({
    defaultValues: {
      name: user.name || "",
      username: user.username || "",
      gender: user.gender || "",
      email: user.email || "",
      bio: user.bio || "",
      role: user.role || "",
    },
    resolver: zodResolver(updateUserSchema),
  });

  const onSubmit = async (value: z.infer<typeof updateUserSchema>) => {
    const res = await updateUser(user._id.toString(), value);

    if (!res.success) {
      toast.error(res.message);
      form.reset();
      return;
    }

    await getSession();
    setOpen(false);
    toast.success(res.message);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={"outline"}
          size={type === "dashboard" ? "icon" : "sm"}
          aria-label="edit"
        >
          {type !== "dashboard" && "Edit"}
          <SquarePen />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form
          className="space-y-4"
          method="POST"
          onSubmit={form.handleSubmit(onSubmit, (errors) =>
            console.log(errors),
          )}
        >
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>Edit your details</DialogDescription>
          </DialogHeader>
          <FieldGroup className="grid md:grid-cols-2">
            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    placeholder="Enter your name"
                    id={field.name}
                    {...field}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="username"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Username</FieldLabel>
                  <Input
                    placeholder="Enter your username"
                    id={field.name}
                    {...field}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input
                  placeholder="Enter your email"
                  id={field.name}
                  disabled
                  {...field}
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          {isAdmin ? (
            <FieldGroup className="grid md:grid-cols-2 gap-3">
              <Controller
                control={form.control}
                name="gender"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Gender</FieldLabel>
                    <FieldDescription className="text-xs line-clamp-2 mb-4">
                      Update the gender for the user
                    </FieldDescription>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Role</SelectLabel>
                          <SelectItem value="male">male</SelectItem>
                          <SelectItem value="female">female</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="role"
                render={({ field, fieldState }) => (
                  <Field
                    aria-disabled={
                      user._id.toString() === session.data?.user?.id
                    }
                  >
                    <FieldLabel>Role</FieldLabel>
                    <FieldDescription className="text-destructive text-xs line-clamp-2">
                      Please be cautious when updating roles
                    </FieldDescription>
                    <Select
                      disabled={user._id.toString() === session.data?.user?.id}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Role</SelectLabel>
                          <SelectItem value="user">user</SelectItem>
                          <SelectItem value="admin">admin</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          ) : (
            <Controller
              control={form.control}
              name="gender"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Gender</FieldLabel>
                  <FieldDescription className="text-xs">
                    Update the gender of the user
                  </FieldDescription>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Role</SelectLabel>
                        <SelectItem value="male">male</SelectItem>
                        <SelectItem value="female">female</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          )}

          <Controller
            control={form.control}
            name="bio"
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="bio"> Bio </FieldLabel>
                <Textarea
                  id={field.name}
                  placeholder="Enter your bio"
                  className="resize-none h-30"
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button
                variant={"ghost"}
                type="button"
                size={"sm"}
                disabled={form.formState.isSubmitting}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              variant={"outline"}
              type="submit"
              size={"sm"}
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <span className="flex items-center gap-x-2">
                  Updating... <Spinner />
                </span>
              ) : (
                "Update"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditUserDialog;
