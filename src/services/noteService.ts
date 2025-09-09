import axios from 'axios';
import type { Note, CreateNoteRequest } from '../types/note';

const BASE_URL = 'https://notehub-public.goit.study/api';
const TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export interface CreateNoteResponse {
  data: Note;
}

export interface DeleteNoteResponse {
  data: Note;
}

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

export const fetchNotes = async ({
  page = 1,
  perPage = 12,
  search,
}: FetchNotesParams = {}): Promise<FetchNotesResponse> => {
  const params: Record<string, string | number> = {
    page,
    perPage,
  };

  if (search && search.trim()) {
    params.search = search;
  }

  const response = await api.get<FetchNotesResponse>('/notes', {
    params,
  });

  return response.data;
};

export const createNote = async (
  noteData: CreateNoteRequest
): Promise<CreateNoteResponse> => {
  const response = await api.post<CreateNoteResponse>(
    '/notes',
    noteData
  );

  return response.data;
};

export const deleteNote = async (id: string): Promise<DeleteNoteResponse> => {
  const response = await api.delete<DeleteNoteResponse>(
    `/notes/${id}`
  );

  return response.data;
};