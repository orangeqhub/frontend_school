// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Switch } from '@/components/ui/switch';
// import { Separator } from '@/components/ui/separator';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';
// import { toast } from '@/hooks/use-toast';

// export default function AdminSettings() {
//   const user  = {
//     name:"krishna",
//     email:""
//   };

//   const handleSave = () => {
//     toast({ title: 'Settings saved successfully' });
//   };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold font-heading">Settings</h1>
//         <p className="text-muted-foreground mt-1">Manage your account and system settings</p>
//       </div>

//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* Profile Section */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Profile</CardTitle>
//             <CardDescription>Manage your personal information</CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             <div className="flex items-center gap-4">
//               <Avatar className="h-20 w-20">
//                 <AvatarFallback className="bg-admin text-admin-foreground text-2xl">
//                   {user?.name?.charAt(0) || 'A'}
//                 </AvatarFallback>
//               </Avatar>
//               <div>
//                 <Button variant="outline" size="sm">Change Photo</Button>
//                 <p className="text-xs text-muted-foreground mt-1">JPG, PNG. Max 2MB</p>
//               </div>
//             </div>
//             <Separator />
//             <div className="grid gap-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="firstName">First Name</Label>
//                   <Input id="firstName" defaultValue="Admin" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="lastName">Last Name</Label>
//                   <Input id="lastName" defaultValue="User" />
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input id="email" type="email" defaultValue={user?.email || 'admin@school.edu'} />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="phone">Phone</Label>
//                 <Input id="phone" defaultValue="+1 234-567-8900" />
//               </div>
//             </div>
//             <Button onClick={handleSave}>Save Changes</Button>
//           </CardContent>
//         </Card>

//         {/* System Settings */}
//         <Card>
//           <CardHeader>
//             <CardTitle>System Settings</CardTitle>
//             <CardDescription>Configure system-wide preferences</CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             <div className="flex items-center justify-between">
//               <div className="space-y-0.5">
//                 <Label>Email Notifications</Label>
//                 <p className="text-sm text-muted-foreground">Receive email alerts for important events</p>
//               </div>
//               <Switch defaultChecked />
//             </div>
//             <Separator />
//             <div className="flex items-center justify-between">
//               <div className="space-y-0.5">
//                 <Label>Auto-backup</Label>
//                 <p className="text-sm text-muted-foreground">Automatically backup data daily</p>
//               </div>
//               <Switch defaultChecked />
//             </div>
//             <Separator />
//             <div className="flex items-center justify-between">
//               <div className="space-y-0.5">
//                 <Label>Maintenance Mode</Label>
//                 <p className="text-sm text-muted-foreground">Temporarily disable access for non-admins</p>
//               </div>
//               <Switch />
//             </div>
//             <Separator />
//             <div className="flex items-center justify-between">
//               <div className="space-y-0.5">
//                 <Label>Activity Logging</Label>
//                 <p className="text-sm text-muted-foreground">Log all user activities</p>
//               </div>
//               <Switch defaultChecked />
//             </div>
//           </CardContent>
//         </Card>

//         {/* Security Section */}
//         <Card className="lg:col-span-2">
//           <CardHeader>
//             <CardTitle>Security</CardTitle>
//             <CardDescription>Manage your account security settings</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="grid gap-4 md:grid-cols-2">
//               <div className="space-y-2">
//                 <Label htmlFor="currentPassword">Current Password</Label>
//                 <Input id="currentPassword" type="password" />
//               </div>
//               <div />
//               <div className="space-y-2">
//                 <Label htmlFor="newPassword">New Password</Label>
//                 <Input id="newPassword" type="password" />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword">Confirm New Password</Label>
//                 <Input id="confirmPassword" type="password" />
//               </div>
//             </div>
//             <Button className="mt-4" onClick={handleSave}>Update Password</Button>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useState } from "react";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function AdminSettings() {
  const user = {
    name: "krishna",
    email: "",
  };

  // UI only: prevent double click
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleSave = () => {
    toast({ title: "Settings saved successfully" });
  };

  const handleSaveProfile = async () => {
    if (savingProfile) return;
    try {
      setSavingProfile(true);

      // keeping your old function unchanged
      handleSave();

      // small delay just for UI feedback
      await new Promise((r) => setTimeout(r, 600));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (savingPassword) return;
    try {
      setSavingPassword(true);

      // keeping your old function unchanged
      handleSave();

      await new Promise((r) => setTimeout(r, 600));
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="min-w-0">
        <h1 className="text-3xl font-bold font-heading truncate">Settings</h1>
        <p className="text-muted-foreground mt-1 truncate">
          Manage your account and system settings
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile Section */}
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="truncate">Profile</CardTitle>
            <CardDescription className="truncate">
              Manage your personal information
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-admin text-admin-foreground text-2xl">
                  {user?.name?.charAt(0)?.toUpperCase() || "A"}
                </AvatarFallback>
              </Avatar>

              <div className="space-y-2">
                <Button variant="outline" size="sm" disabled={savingProfile}>
                  Change Photo
                </Button>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG. Max 2MB
                </p>
                <p className="text-xs text-muted-foreground">
                  Logged in as:{" "}
                  <span title={user?.name}>
                    {truncate(user?.name, 10)}
                  </span>
                </p>
              </div>
            </div>

            <Separator />

            <div className="grid gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Admin" disabled={savingProfile} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="User" disabled={savingProfile} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue={user?.email || "admin@school.edu"}
                  disabled={savingProfile}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" defaultValue="+1 234-567-8900" disabled={savingProfile} />
              </div>
            </div>

            <Button
              onClick={handleSaveProfile}
              disabled={savingProfile}
              className="w-full sm:w-auto"
            >
              {savingProfile ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="truncate">System Settings</CardTitle>
            <CardDescription className="truncate">
              Configure system-wide preferences
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5 min-w-0">
                <Label className="truncate">Email Notifications</Label>
                <p className="text-sm text-muted-foreground truncate">
                  Receive email alerts for important events
                </p>
              </div>
              <Switch defaultChecked disabled={savingProfile || savingPassword} />
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5 min-w-0">
                <Label className="truncate">Auto-backup</Label>
                <p className="text-sm text-muted-foreground truncate">
                  Automatically backup data daily
                </p>
              </div>
              <Switch defaultChecked disabled={savingProfile || savingPassword} />
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5 min-w-0">
                <Label className="truncate">Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground truncate">
                  Temporarily disable access for non-admins
                </p>
              </div>
              <Switch disabled={savingProfile || savingPassword} />
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5 min-w-0">
                <Label className="truncate">Activity Logging</Label>
                <p className="text-sm text-muted-foreground truncate">
                  Log all user activities
                </p>
              </div>
              <Switch defaultChecked disabled={savingProfile || savingPassword} />
            </div>
          </CardContent>
        </Card>

        {/* Security Section */}
        <Card className="lg:col-span-2 overflow-hidden">
          <CardHeader>
            <CardTitle className="truncate">Security</CardTitle>
            <CardDescription className="truncate">
              Manage your account security settings
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  disabled={savingPassword}
                />
              </div>

              <div />

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" disabled={savingPassword} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  disabled={savingPassword}
                />
              </div>
            </div>

            <Button
              className="mt-4 w-full sm:w-auto"
              onClick={handleUpdatePassword}
              disabled={savingPassword}
            >
              {savingPassword ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Password"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
