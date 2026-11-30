// utils/publishNr.js
import { randomBytes } from "node:crypto";

const blogPublishNr = (prefix = "pn") =>
  prefix + randomBytes(3).toString("hex");

export default blogPublishNr;