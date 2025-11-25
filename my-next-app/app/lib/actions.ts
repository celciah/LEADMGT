'use server';

import {
  addLeadAction as addLeadDB,
  getLeadsAction as getLeadsDB,
  updateLeadAction as updateLeadDB,
  deleteLeadAction as deleteLeadDB
} from "@/app/lib/mongodb";

export async function addLeadAction(data: any) {
  return addLeadDB(data);
}

export async function getLeadsAction(searchTerm: string, filters: any) {
  return getLeadsDB(searchTerm, filters);
}

export async function updateLeadAction(id: string, updateData: any) {
  return updateLeadDB(id, updateData);
}

export async function deleteLeadAction(id: string) {
  return deleteLeadDB(id);
}
