"use client";
import { useState } from "react";
import DeskIcon from "./components/DeskIcon";
import PageWindow from "./components/pageWindow";
import Taskbar from "./components/taskbar";
import MePage from "./pages/mePage";
import ListPage from "./pages/listPage";
import FfPage from "./pages/ffPage";
import GamePage from "./pages/gamePage";
import Update from "./pages/update";

type WindowState = {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  z: number;
  icon: string;
};

const pageWindows = [
  {
    id: "mePage",
    windowName: "mePage",
    component: <MePage />,
  },
  {
    id: "TheList",
    windowName: "The List",
    component: <ListPage />,
  },
  {
    id: "gameShelf",
    windowName: "Game Shelf",
    component: <GamePage />,
  },
  {
    id: "ffxiv",
    windowName: "FFXIV",
    component: <FfPage />,
  },
  {
    id: "update",
    windowName: "Latest Update",
    component: <Update />,
  },
] as const;

const icons = [
  { name: "Latest Update", icon: "/file.svg", id: "update" },
  { name: "Its Me", icon: "/vercel.svg", id: "mePage" },
  { name: "The List", icon: "/globe.svg", id: "TheList" },
  { name: "Game Shelf", icon: "/start.webp", id: "gameShelf" },
  { name: "FFXIV", icon: "/window.svg", id: "ffxiv" },
] as const


export default function Home() {
  const [windows, setWindows] = useState<Record<string, WindowState>>({
    mePage: {
      open: false, minimized: false, z: 1, icon: "/vercel.svg",
      maximized: false
    },
    TheList: {
      open: false, minimized: false, z: 1, icon: "/globe.svg",
      maximized: false
    },
    gameShelf: {
      open: false, minimized: false, z: 1, icon: "/start.webp",
      maximized: false
    },
    ffxiv: {
      open: false, minimized: false, z: 1, icon: "/window.svg",
      maximized: false
    },
    update: {
      open: false, minimized: false, z: 1, icon: "/file.svg",
      maximized: false
    },
  });

  const [zCounter, setZCounter] = useState(1);

  const focusWindow = (id: string) => {
    setWindows((w) => ({
      ...w,
      [id]: {
        ...w[id],
        minimized: false,
        z: zCounter + 1,
      },
    }));
    setZCounter((curr) => curr + 1)
  };

  const closeWindow = (id: string) => {
    setWindows((w) => ({
      ...w,
      [id]: {
        ...w[id], open: false,
        minimized: false,
        maximized: false
      },
    }));
  };

  const minimizeWindow = (id: string) => {
    setWindows((w) => ({
      ...w,
      [id]: { ...w[id], minimized: true },
    }));
  };

  const toggleMaximize = (id: string) => {
    setWindows((w) => ({
      ...w,
      [id]: {
        ...w[id],
        maximized: !w[id].maximized,
        z: zCounter + 1,
      },
    }));
    setZCounter((curr) => curr + 1)
  };

  const toggleMinimize = (id: string) => {
    setWindows((w) => ({
      ...w,
      [id]: {
        ...w[id],
        minimized: !w[id].minimized,
        z: zCounter + 1,
      },
    }));
    setZCounter((curr) => curr + 1)
  };

  const openWindow = (id: string) => {
    setWindows((w) => ({
      ...w,
      [id]: {
        ...w[id],
        open: true,
        minimized: false,
        z: zCounter + 1,
      },
    }));
    setZCounter((curr) => curr + 1)
  };

  return (
    <main className="overflow-hidden">
      <div className="bg-[url('/wallpaper.webp')] bg-cover bg-no-repeat w-screen h-screen flex items-end">
        {pageWindows.map(({ id, windowName, component }) => (
          <PageWindow
            key={id}
            windowName={windowName}
            isOpen={windows[id].open}
            isMinimized={windows[id].minimized}
            isMaximized={windows[id].maximized}
            zCounter={windows[id].z}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
            onFocus={() => focusWindow(id)}
            onMaximize={() => toggleMaximize(id)}
          >
            {component}
          </PageWindow>
        ))}

        <div className="grid grid-cols-1 gap-5 absolute self-start pt-4 pl-3">
          {icons.map((icons) => (
            <DeskIcon key={icons.id} name={icons.name} icon={icons.icon} onOpen={() => openWindow(icons.id)} />
          ))}
        </div>

        <Taskbar windows={windows} onToggle={toggleMinimize} />
      </div>
    </main>
  );
}
