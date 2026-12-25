import type { ImageMetadata } from "astro";
import classroom from "../assets/site/classroom.webp";
import group from "../assets/site/group.webp";
import notebook from "../assets/site/student-books.webp";
import writing from "../assets/site/student-writing.webp";
import lesson from "../assets/site/online-lesson.webp";
import together from "../assets/site/learning-together.webp";
import tutor from "../assets/site/online-tutor.webp";
import tutorTablet from "../assets/site/tutor-tablet.webp";
import oneOnOne from "../assets/site/one-on-one.webp";
import type { Band } from "./site";

export interface Programme {
  id: string;
  name: string;
  short: string;
  facts: [string, string][];
  fees: { price: string; unit: string; note?: string }[];
  terms: string;
  /** Fee shown on the staircase for each band of classes; null = not offered. */
  byBand: Record<Band, { price: string; unit: string } | null>;
  home: string;
  services: string[];
  courses: string[];
  images: { home: ImageMetadata; services: ImageMetadata; courses: ImageMetadata };
}

export const programmes: Programme[] = [
  {
    id: "daily",
    name: "Daily School Support",
    short: "Every school day, sorted.",
    facts: [
      ["Grades", "LKG to 7th"],
      ["Services", "Doubt clearance, homework help, concept clarity"],
      ["Syllabi", "All syllabi covered"],
    ],
    fees: [
      { price: "₹3000", unit: "per month", note: "LKG–4th" },
      { price: "₹4500", unit: "per month", note: "5th–7th" },
    ],
    terms: "Minimum 20 days of classes a month",
    byBand: {
      lower: { price: "₹3000", unit: "per month, 20+ days" },
      middle: { price: "₹4500", unit: "per month, 20+ days" },
      upper: null,
    },
    home: "Our program delivers consistent academic support through well-structured online tuition classes, helping young learners stay on track every day. We assist students with clear lectures, guided homework sessions, and doubt-solving support, ensuring a strong foundation in academic learning.",
    services: [
      "Our program offers consistent, day-to-day academic support to help young learners build a strong foundation in their studies. Through our online tuition Kerala platform, students receive guidance with lectures, homework, and doubt-solving in a structured and supportive environment.",
      "Recognized among the best online tuition in Kerala and trusted online tuition centres in Kerala, we provide engaging online classes for students that strengthen core concepts and promote effective academic learning from an early stage.",
    ],
    courses: [
      "Our program delivers reliable, day-to-day academic support, helping young learners develop a strong base in their studies. Through our online tuition in Kerala platform, students are guided with clear lessons, homework assistance, and doubt-solving in a well-structured and supportive setting. Our online platform for learning makes it easier for students to access academic guidance from the comfort of home.",
      "Known as one of the best online tuition in Kerala and among trusted online tuition centres in Kerala, we offer interactive online classes for students that enhance core understanding and encourage effective academic learning right from the beginning.",
    ],
    images: { home: classroom, services: lesson, courses: writing },
  },
  {
    id: "group",
    name: "Special Group Tuition",
    short: "Two to four students. No back row.",
    facts: [
      ["Grades", "All grades"],
      ["Group size", "Small group sessions, 2–4 students"],
      ["Subjects", "All subjects"],
      ["Syllabi", "All syllabi covered (CBSE, ICSE, State Boards)"],
    ],
    fees: [{ price: "₹1500", unit: "per student" }],
    terms: "8 classes per month",
    byBand: {
      lower: { price: "₹1500", unit: "per student, 8 classes a month" },
      middle: { price: "₹1500", unit: "per student, 8 classes a month" },
      upper: { price: "₹1500", unit: "per student, 8 classes a month" },
    },
    home: "Our Special Group Tuition, with 2–4 students in a group, offers small, focused tuition classes where students learn together in a supportive and interactive environment. As part of our online tuition Kerala programs, these sessions encourage collaboration while closely following the school syllabus to ensure strong academic learning outcomes.",
    services: [
      "Our Special Group Tuition, with 2–4 students in a group, offers small, guided sessions where students learn together in a collaborative and supportive environment. Through our online tuition Kerala programs, we ensure that every session closely follows the school syllabus while making learning engaging and easy to understand.",
      "As one of the best online tuition in Kerala and trusted online tuition centres in Kerala, we provide interactive online classes for students that encourage participation, improve understanding, and build strong academic learning foundations from an early stage.",
    ],
    courses: [
      "Our Special Group Tuition, with 2–4 students in a group, offers small, well-guided classes where students can learn together in a friendly and supportive environment. Our online tuition programs in Kerala closely follow the school syllabus while keeping lessons simple, engaging, and easy to understand. Our online platform for learning provides students with easy access to lessons and academic support from the comfort of home.",
      "Recognised as a reliable option for online tuition in Kerala, we provide interactive classes that encourage students to participate, ask questions, and develop a stronger understanding of their subjects. Our goal is to build a strong academic foundation from an early stage while making learning enjoyable and comfortable from home.",
    ],
    images: { home: group, services: together, courses: notebook },
  },
  {
    id: "one-on-one",
    name: "One-on-One Tuition",
    short: "One student, one tutor, any subject.",
    facts: [
      ["Grades", "All classes"],
      ["Subjects", "All subjects"],
      ["Syllabi", "All syllabi covered"],
    ],
    fees: [{ price: "₹350", unit: "per hour, per subject", note: "10 hours per subject a month" }],
    terms: "Students enrolling in multiple subjects are eligible for a fee concession. T&C apply.",
    byBand: {
      lower: { price: "₹350", unit: "per hour, per subject" },
      middle: { price: "₹350", unit: "per hour, per subject" },
      upper: { price: "₹350", unit: "per hour, per subject" },
    },
    home: "Our One-on-One Tuition program is part of our leading online tuition Kerala services, designed to deliver focused and result-driven learning for students of all grades and subjects. Recognized among the best online tuition in Kerala, we provide personalized sessions tailored to each student’s unique needs, ensuring better understanding and academic growth.",
    services: [
      "Our One-on-One Tuition offers highly focused and personalized learning for students across all grades and subjects. As part of our online tuition Kerala programs, each session is carefully tailored to meet the individual needs of the student, ensuring better understanding and steady academic progress.",
      "Recognized among the best online tuition in Kerala and trusted online tuition centres in Kerala, we provide expert-led online classes for students with experienced coaching, helping learners gain confidence, improve performance, and achieve strong academic learning outcomes.",
    ],
    courses: [
      "Our One-on-One Tuition provides dedicated and personalized learning for students of all grades and subjects. As part of our online tuition in Kerala programs, each session is customized to suit the student’s individual needs, ensuring clear understanding and consistent academic progress. Our online platform for learning provides students with convenient access to personalised academic support from the comfort of home.",
      "Recognized among the best online tuition in Kerala and trusted online tuition centres in Kerala, we offer expert-led online classes for students with experienced guidance, helping learners build confidence, enhance performance, and achieve strong academic learning results.",
    ],
    images: { home: tutor, services: tutorTablet, courses: oneOnOne },
  },
];
