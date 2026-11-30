const toshkentFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tashkent",
});

export function today(): string {
  return toshkentFormatter.format(new Date());
}
