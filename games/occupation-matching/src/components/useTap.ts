import { useRef, type PointerEvent } from "react";

const GHOST_CLICK_MS = 700;

/**
 * 小朋友可能兩隻手一起點，或手掌搭在畫面上。iPad Safari 這時會丟掉部分 click，
 * 所以手指在圖卡上離開就當作點了一下；click 只留給鍵盤和輔助功能。
 * Safari 也會把觸控事件送給已停用的按鈕，所以要自己檢查 disabled。
 */
export function useTap(onTap: () => void, disabled: boolean) {
  const pressed = useRef(new Set<number>());
  const lastTap = useRef(-Infinity);

  return {
    onPointerDown(event: PointerEvent) {
      if (event.button === 0) pressed.current.add(event.pointerId);
    },
    onPointerCancel(event: PointerEvent) {
      pressed.current.delete(event.pointerId);
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (!pressed.current.delete(event.pointerId) || disabled) return;
      const box = event.currentTarget.getBoundingClientRect();
      const inside =
        event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) return;
      lastTap.current = performance.now();
      onTap();
    },
    onClick() {
      // 同一下觸控之後補來的 click，已經處理過
      if (performance.now() - lastTap.current < GHOST_CLICK_MS) return;
      onTap();
    },
  };
}
