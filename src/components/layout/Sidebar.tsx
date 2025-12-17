"use client";

import {
  Home,
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
  MoreHorizontal,
  LogOut,
  Settings
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "../ui/avatar";

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { user, logout } = useAuth();

  const navigation = [
    { name: "Home", icon: Home, page: "home" },
    { name: "Explore", icon: Search, page: "explore" },
    { name: "Notifications", icon: Bell, page: "notifications", badge: true },
    { name: "Messages", icon: Mail, page: "messages" },
    { name: "Bookmarks", icon: Bookmark, page: "bookmarks" },
    { name: "Profile", icon: User, page: "profile" },
    { name: "More", icon: MoreHorizontal, page: "more" },
  ];

  return (
    <div className="w-64 h-screen border-r border-gray-800 p-4 flex flex-col justify-between text-white">

      {/* Navigation Items */}
      <div className="space-y-3">
        {navigation.map((item) => (
          <button
            key={item.name}
            onClick={() => onNavigate(item.page)}
            className={`flex items-center gap-3 p-3 rounded-xl w-full text-left transition ${
              currentPage === item.page
                ? "bg-gray-900 text-white font-semibold"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <item.icon className="h-6 w-6" />
            <span>{item.name}</span>

            {item.badge && (
              <span className="ml-auto bg-blue-500 text-white text-xs rounded-full px-2 py-0.5">
                1
              </span>
            )}
          </button>
        ))}
      </div>

      {/* === USER DROPDOWN (BOTTOM) === */}
      {user && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800 transition">
              <Avatar>
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.displayName[0]}</AvatarFallback>
              </Avatar>

              <div className="flex flex-col text-left">
                <span className="font-semibold">{user.displayName}</span>
                <span className="text-gray-400 text-sm">@{user.username}</span>
              </div>
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-56">
            <DropdownMenuItem onClick={() => onNavigate("profile")}>
              <User className="w-4 h-4 mr-2" /> Profile
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Settings className="w-4 h-4 mr-2" /> Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={logout}
              className="text-red-500 focus:text-red-600"
            >
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
