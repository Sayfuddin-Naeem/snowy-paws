import { Toaster } from "react-hot-toast";

export default function ToastConfig() {
  return (
    <Toaster
      position="top-right"
      containerStyle={{ top: "12rem" }}
      reverseOrder={false}
      gutter={12}
      toastOptions={{
        duration: 3000,
        style: {
          background: "var(--b1)",
          color: "var(--bc)",
          borderRadius: "10px",
          fontSize: "1.4rem",
          padding: "12px 16px",
        },
        success: {
          icon: "✅",
          style: {
            background: "oklch(92% 0.03 160)", // soft green
            color: "#1d232a",
          },
        },
        error: {
          icon: "❌",
          style: {
            background: "oklch(92% 0.03 30)", // soft red
            color: "#1d232a",
          },
        },
        warning: {
          icon: "⚠️",
          style: {
            background: "oklch(92% 0.05 95)", // soft yellow
            color: "#1d232a",
          },
        },
        info: {
          icon: "ℹ️",
          style: {
            background: "oklch(92% 0.03 240)", // soft blue
            color: "#1d232a",
          },
        },
      }}
    />
  );
}
