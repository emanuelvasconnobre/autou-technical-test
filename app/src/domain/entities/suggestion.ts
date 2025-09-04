export class Suggestion {
  constructor(
    public text: string,
    public confidence: number,
    public reasoning?: string
  ) {}
}