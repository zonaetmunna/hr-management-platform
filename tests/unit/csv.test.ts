import { csvLine } from "@/lib/csv"
import { describe, expect, it } from "vitest"

describe("csvLine", () => {
  it("joins plain values with commas and ends with CRLF", () => {
    expect(csvLine(["a", 1, 2.5])).toBe("a,1,2.5\r\n")
  })

  it("writes null and undefined as empty cells", () => {
    expect(csvLine([null, undefined, "x"])).toBe(",,x\r\n")
  })

  it("quotes cells with commas, quotes or newlines", () => {
    expect(csvLine(["Doe, Jane", 'say "hi"', "two\nlines"])).toBe('"Doe, Jane","say ""hi""","two\nlines"\r\n')
  })

  it("prefixes cells a spreadsheet would run as a formula", () => {
    expect(csvLine(["=SUM(A1)", "+1", "-2", "@cmd"])).toBe("'=SUM(A1),'+1,'-2,'@cmd\r\n")
  })
})
