import { describe, expect, it } from "vitest";
import { aggregateReportSchema, roleSchema } from "./schema";

describe("CareerTry shared contracts", () => {
  it("rejects learner identity fields from aggregate reports", () => {
    const result = aggregateReportSchema.safeParse({ id:"r1", sessionLabel:"Cohort A", synthetic:true, nBand:"10–19", cells:[], studentId:"x" });
    expect(result.success).toBe(false);
  });
  it("accepts a role composed only from frozen IDs", () => {
    expect(roleSchema.parse({ id:"cna", title:"Certified Nursing Assistant", shortTitle:"CNA", summary:"A role summary", training:"Sample training", jobFeatures:["bodily-fluids","lifting-and-mobility"], adjacentRoleIds:["lpn"], requirements:[{label:"Training",detail:"Varies",variesByState:true}] }).id).toBe("cna");
  });
});
