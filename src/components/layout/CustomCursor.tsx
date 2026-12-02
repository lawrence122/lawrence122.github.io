import { useEffect, useState } from "react"
import { SparkleBold, SparkleSlim } from "../decor/Stars"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setHovering(
        !!(e.target as HTMLElement).closest(
          "a, button, [role='button'], [role='switch'], input, textarea"
        )
      )
    }

    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <SparkleBold className={`pointer-events-none fixed left-0 top-0 z-9999999
        hidden overflow-visible pointer-fine:block
        stroke-mid-brown dark:stroke-beige stroke-[1.5] transition-[width,height,fill] duration-150
        ${hovering ? "size-6 fill-transparent" : "size-4 fill-mid-brown dark:fill-beige" }`}
    style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)` }}
    />

    // <SparkleSlim className={`pointer-events-none fixed left-0 top-0 z-9999999
    //     hidden overflow-visible pointer-fine:block
    //     stroke-mid-brown dark:stroke-copper stroke-[1.5] transition-[width,height,fill] duration-150
    //     ${hovering ? "size-6 fill-transparent" : "size-4 fill-mid-brown dark:fill-copper" }`}
    // style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)` }}
    // />
  )
}