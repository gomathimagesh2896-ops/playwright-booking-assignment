export function getBookingDates() {
  const today = new Date();

  const checkIn = new Date(today);
  checkIn.setDate(today.getDate() + 1);

  const checkOut = new Date(today);
  checkOut.setDate(today.getDate() + 3);

  const format = (date: Date) =>
    date.toLocaleDateString('en-GB'); // dd/MM/yyyy

  return {
    checkIn: format(checkIn),
    checkOut: format(checkOut)
  };
}