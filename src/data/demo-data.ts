import { aggregateReportSchema, demoSessionSchema } from "@/contracts/schema";

export const demoSessions = [
  { id:"fall-cohort-a", title:"Healthcare Foundations — Fall cohort (fictional)", editionIds:["cna-long-term-care-day"], mode:"solo", status:"closed" },
  { id:"career-lab", title:"Career Lab open house (fictional)", editionIds:["cna-long-term-care-day","medical-assistant-primary-care-day","phlebotomist-hospital-early-morning"], mode:"facilitated", status:"replay" },
  { id:"advising-packet", title:"Advising packet test (fictional)", editionIds:["pharmacy-tech-retail-evening"], mode:"print", status:"draft" },
].map((value)=>demoSessionSchema.parse(value));

export const demoReport = aggregateReportSchema.parse({
  id:"sample-report", sessionLabel:"Healthcare Foundations — Fall cohort (fictional)", synthetic:true, nBand:"20–49",
  cells:[
    {label:"Expectations changed after the simulation",value:"most"},
    {label:"Wanted to explore an adjacent role",value:"some"},
    {label:"Flagged lifting and mobility as difficult",value:"suppressed"},
    {label:"Named a question for a program advisor",value:"nearly all"},
  ],
});

export const editorialChecks = [
  ["Illustrative status", "Required and present"],
  ["Practitioner reviews", "0 of 2 — pending"],
  ["Clinical sign-off", "Pending for every scope node"],
  ["Composite labeling", "Present"],
  ["Source freshness", "Sample figures only"],
  ["Graph integrity", "Checked in CI"],
] as const;
