import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../card";
import { Input } from "../../input";
import { Button } from "../../button";
import theme from "../../theme";

const formatRupiah = (number) => {
  return Number(number || 0).toLocaleString("id-ID");
};

const KPRSimulator = ({ propertyPrice = 0 }) => {
  const [price, setPrice] = useState(propertyPrice || "");
  const [dpType, setDpType] = useState("percent");
  const [dpPercent, setDpPercent] = useState(20);
  const [dpNominal, setDpNominal] = useState("");
  const [interest, setInterest] = useState(5);
  const [tenor, setTenor] = useState(15);

  useEffect(() => {
    if (propertyPrice) {
      setPrice(propertyPrice);
    }
  }, [propertyPrice]);

  const dpValue = useMemo(() => {
    if (!price) return 0;

    if (dpType === "percent") {
      return (Number(price) * Number(dpPercent)) / 100;
    }

    return Number(dpNominal);
  }, [
    price,
    dpPercent,
    dpNominal,
    dpType,
  ]);

  const loanAmount = Math.max(
    Number(price) - dpValue,
    0
  );

  const monthlyInstallment = useMemo(() => {
    if (!loanAmount) return 0;

    const r = Number(interest) / 100 / 12;
    const n = Number(tenor) * 12;

    if (r === 0) {
      return loanAmount / n;
    }

    return (
      (loanAmount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1)
    );
  }, [
    loanAmount,
    interest,
    tenor,
  ]);

  return (
    <section className="mt-20">
      <Card className="rounded-3xl shadow-lg">

        <CardHeader>
          <CardTitle className="text-3xl">
            Simulasi KPR
          </CardTitle>

          <p className="text-gray-500">
            Hitung estimasi cicilan rumah Anda.
          </p>
        </CardHeader>

        <CardContent>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* FORM */}

            <div className="space-y-6">

              <div>
                <label className="font-semibold">
                  Harga Properti
                </label>

                <Input
                  type="number"
                  value={price}
                  onChange={(e) =>
                    setPrice(e.target.value)
                  }
                />
              </div>

              <div>

                <label className="font-semibold block mb-3">
                  Uang Muka (DP)
                </label>

                <div className="flex gap-6 mb-4">

                  <label className="flex items-center gap-2">

                    <input
                      type="radio"
                      checked={dpType === "percent"}
                      onChange={() =>
                        setDpType("percent")
                      }
                    />

                    Persentase

                  </label>

                  <label className="flex items-center gap-2">

                    <input
                      type="radio"
                      checked={dpType === "nominal"}
                      onChange={() =>
                        setDpType("nominal")
                      }
                    />

                    Nominal

                  </label>

                </div>

                {dpType === "percent" ? (
                  <Input
                    type="number"
                    value={dpPercent}
                    onChange={(e) =>
                      setDpPercent(e.target.value)
                    }
                  />
                ) : (
                  <Input
                    type="number"
                    value={dpNominal}
                    onChange={(e) =>
                      setDpNominal(e.target.value)
                    }
                  />
                )}

              </div>

              <div>

                <label className="font-semibold">
                  Tenor
                </label>

                <select
                  value={tenor}
                  onChange={(e) =>
                    setTenor(e.target.value)
                  }
                  className="w-full border rounded-lg px-4 py-3 mt-2"
                >

                  {[5,10,15,20,25,30].map(item=>(
                    <option
                      key={item}
                      value={item}
                    >
                      {item} Tahun
                    </option>
                  ))}

                </select>

              </div>

              <div>

                <label className="font-semibold">
                  Suku Bunga (%)
                </label>

                <Input
                  type="number"
                  value={interest}
                  onChange={(e)=>
                    setInterest(e.target.value)
                  }
                />

              </div>

              <Button
                variant="outline"
                onClick={()=>{
                  setDpPercent(20);
                  setDpNominal("");
                  setInterest(5);
                  setTenor(15);

                  if(propertyPrice){
                    setPrice(propertyPrice);
                  }else{
                    setPrice("");
                  }
                }}
              >
                Reset Simulasi
              </Button>

            </div>

            {/* HASIL */}

            <Card className="bg-slate-50 border">

              <CardContent className="pt-8 space-y-5">

                <div className="flex justify-between">

                  <span>Harga Properti</span>

                  <strong>
                    Rp {formatRupiah(price)}
                  </strong>

                </div>

                <div className="flex justify-between">

                  <span>DP</span>

                  <strong>
                    Rp {formatRupiah(dpValue)}
                  </strong>

                </div>

                <div className="flex justify-between">

                  <span>Total Pinjaman</span>

                  <strong>
                    Rp {formatRupiah(loanAmount)}
                  </strong>

                </div>

                <hr/>

                <div className="text-center">

                  <p className="text-gray-500">
                    Estimasi Cicilan
                  </p>

                  <h2 className={`text-4xl font-bold ${theme.class.text} mt-3`}>

                    Rp {formatRupiah(monthlyInstallment)}

                  </h2>

                  <p className="text-gray-500 mt-1">
                    / bulan
                  </p>

                </div>

                <p className="text-xs text-gray-400 text-center">
                  *Perhitungan hanya simulasi
                </p>

              </CardContent>

            </Card>

          </div>

        </CardContent>

      </Card>
    </section>
  );
};

export default KPRSimulator;