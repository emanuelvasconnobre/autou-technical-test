export class Classification {
  constructor(
    public is_productive: boolean,
    public confidence: number,
    public category: string,
    public reasoning?: string
  ) {}
}
