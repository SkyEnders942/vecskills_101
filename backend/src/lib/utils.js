import path from "path"

const currentDir = import.meta.dirname
export const uploadPath = path.join(currentDir , ".." , ".." , "/uploads")

export const Status = "pending" || "progress" || "closed" || "cancelled" || "done"
