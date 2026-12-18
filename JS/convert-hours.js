export function convertHour(time) {
  let hour = time.slice(11, 13);
  hour = parseInt(hour);

  let period = hour >= 12 ? "PM" : "AM";

  hour = hour == 0 ? 12 : hour <= 12 ? hour : hour - 12;

  return `${hour} ${period}`;
}
