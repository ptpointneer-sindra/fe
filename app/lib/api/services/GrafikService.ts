import { client } from "../client";
import type { BaseResponse } from "~/types/api/base";
import type { PaginationResponse, Teknisi } from "~/types/api/teknisi";

export const getGrafikSlaMonitor = () =>
  client.get<any>("/api/grafik/sla-monitor").then((res) => res.data);
export const getGrafikSlaCompliance = () =>
  client.get<any>("/api/grafik/sla-compliance").then((res) => res.data);
export const getGrafikSlaResolution = () =>
  client.get<any>("/api/grafik/sla-resolution").then((res) => res.data);
