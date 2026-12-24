// Helper database Cloud Firestore untuk NOVA CBT (Spark Plan / Gratis Selamanya)
// Menggunakan modular SDK agar hemat kuota read/write dan ringan saat dimuat

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';

// Nama koleksi di Cloud Firestore
const EXAMS_COL = 'exams';
const QUESTIONS_COL = 'questions';
const RESULTS_COL = 'exam_results';

// --- FUNGSI UJIAN (EXAMS) ---

export interface ExamData {
  id?: string;
  name: string;
  code: string;
  schedule: string;
  status: 'Active' | 'In Progress' | 'Upcoming' | 'Selesai';
  duration: number; // dalam menit
  totalStudents?: number;
  activeStudents?: number;
}

/**
 * Mengambil seluruh daftar ujian dari Firestore
 */
export async function getExams(): Promise<ExamData[]> {
  try {
    const q = query(collection(db, EXAMS_COL), orderBy('code', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as ExamData) }));
  } catch (error) {
    console.error('Gagal mengambil daftar ujian:', error);
    return [];
  }
}

/**
 * Menambahkan jadwal ujian baru
 */
export async function createExam(exam: Omit<ExamData, 'id'>) {
  return await addDoc(collection(db, EXAMS_COL), {
    ...exam,
    createdAt: serverTimestamp(),
  });
}

// --- FUNGSI BANK SOAL (QUESTIONS) ---

export interface QuestionData {
  id?: string;
  subject: string;
  type: 'Pilihan Ganda' | 'Essay' | 'Benar/Salah';
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  text: string;
  options: string[];
  answer: number; // index jawaban benar (0, 1, 2, 3)
}

/**
 * Mengambil daftar soal (bisa difilter berdasarkan mata pelajaran)
 */
export async function getQuestions(subject?: string): Promise<QuestionData[]> {
  try {
    const q =
      subject && subject !== 'ALL'
        ? query(collection(db, QUESTIONS_COL), where('subject', '==', subject))
        : collection(db, QUESTIONS_COL);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as QuestionData) }));
  } catch (error) {
    console.error('Gagal mengambil bank soal:', error);
    return [];
  }
}

/**
 * Menambahkan soal baru ke Bank Soal
 */
export async function addQuestion(question: Omit<QuestionData, 'id'>) {
  return await addDoc(collection(db, QUESTIONS_COL), {
    ...question,
    createdAt: serverTimestamp(),
  });
}

/**
 * Menghapus soal berdasarkan ID dokumen
 */
export async function removeQuestion(questionId: string) {
  return await deleteDoc(doc(db, QUESTIONS_COL, questionId));
}

// --- FUNGSI HASIL UJIAN (EXAM RESULTS) ---

export interface ExamResultData {
  id?: string;
  examId: string;
  examCode: string;
  studentId: string;
  studentName: string;
  score: number;
  correct: number;
  total: number;
  warnings: number;
}

/**
 * Menyimpan hasil ujian peserta ke Firestore
 */
export async function submitExamResult(result: Omit<ExamResultData, 'id'>) {
  return await addDoc(collection(db, RESULTS_COL), {
    ...result,
    submittedAt: serverTimestamp(),
  });
}

/**
 * Mengambil riwayat hasil ujian (untuk Dashboard Admin/Guru atau Peserta)
 */
export async function getExamResults(studentId?: string): Promise<ExamResultData[]> {
  try {
    const q = studentId
      ? query(collection(db, RESULTS_COL), where('studentId', '==', studentId))
      : collection(db, RESULTS_COL);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as ExamResultData) }));
  } catch (error) {
    console.error('Gagal mengambil hasil ujian:', error);
    return [];
  }
}
