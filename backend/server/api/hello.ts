import testUtils from "../utils/testUtils";

export default function helloFunc() {
  console.log(testUtils);
  const data = [
    { id: 1, name: "Item One", value: "alpha" },
    { id: 2, name: "Item Two", value: "beta" },
    { id: 3, name: "Item Three", value: "gamma" },
    { id: 4, name: "Item Four", value: "delta" },
    { id: 5, name: "Item Five", value: "epsilon" },
    { id: 6, name: "Item Six", value: "zeta" },
    { id: 7, name: "Item Seven", value: "eta" },
    { id: 8, name: "Item Eight", value: "theta" },
    { id: 9, name: "Item Nine", value: "iota" },
    { id: 10, name: "Item Ten", value: "kappa" },
  ];

  return data;
}
