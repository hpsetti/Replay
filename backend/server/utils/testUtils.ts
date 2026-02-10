export default async function testUtils() {
  const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const evenArr = await arr1.filter((num) => {
    return num % 2 === 0;
  });

  return evenArr;
}
