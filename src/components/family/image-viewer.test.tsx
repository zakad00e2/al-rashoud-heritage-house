import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ImageViewer } from "./image-viewer";

afterEach(cleanup);
const images = [
  { src: "/first.jpg", title: "الأولى" },
  { src: "/second.jpg", title: "الثانية" },
  { src: "/third.jpg", title: "الثالثة" },
  { src: "/fourth.jpg", title: "الرابعة" },
];

describe("Archive viewer", () => {
  it("cycles through four images using buttons and arrow keys", () => {
    render(<ImageViewer images={images} selected={0} onClose={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "الصورة التالية" }));
    expect(screen.getByRole("img").getAttribute("src")).toBe("/second.jpg");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByRole("img").getAttribute("src")).toBe("/first.jpg");
    fireEvent.click(screen.getByRole("button", { name: "الصورة السابقة" }));
    expect(screen.getByRole("img").getAttribute("src")).toBe("/fourth.jpg");
  });
  it("closes with the mobile close button", () => {
    const onClose = vi.fn();
    render(<ImageViewer images={images} selected={0} onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "إغلاق العارض" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
