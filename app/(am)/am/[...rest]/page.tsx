import { notFound } from "next/navigation";

/**
 * Any address that no other page answers. Each language has its own layout, so there is no single
 * "not found" page for the whole site. This sends the address to the one in this folder.
 */
export default function Unknown() {
  notFound();
}
