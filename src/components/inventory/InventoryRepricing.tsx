import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  DollarSign,
  RefreshCw,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";


// TODO: Replace this array with API data later
const DUMMY_SKU_DATA = [
  {
    sku: "GUCCI BLOOM EDP INTENSE 100ML",
    currentPrice: 85,
    costPrice: 42,
    stock: 840,
    ageDays: 105,
    category: "Eau de Parfum",
  },
  {
    sku: "CALVIN KLEIN EUPHORIA EDP 50ML",
    currentPrice: 52,
    costPrice: 22,
    stock: 1200,
    ageDays: 92,
    category: "Eau de Parfum",
  },
  {
    sku: "BURBERRY HER LONDON DREAM EDP 100ML",
    currentPrice: 78,
    costPrice: 38,
    stock: 560,
    ageDays: 88,
    category: "Eau de Parfum",
  },

  // ✅ New SKUs
  {
    sku: "DIOR SAUVAGE EDP 100ML",
    currentPrice: 95,
    costPrice: 50,
    stock: 670,
    ageDays: 110,
    category: "Eau de Parfum",
  },
  {
    sku: "VERSACE EROS EDT 100ML",
    currentPrice: 88,
    costPrice: 44,
    stock: 920,
    ageDays: 97,
    category: "Eau de Toilette",
  },
  {
    sku: "YSL BLACK OPIUM EDP 90ML",
    currentPrice: 102,
    costPrice: 55,
    stock: 480,
    ageDays: 120,
    category: "Eau de Parfum",
  },
];

const InventoryRepricing = () => {
  const [repricingDiscounts, setRepricingDiscounts] = useState<Record<string, number>>({
    "GUCCI BLOOM EDP INTENSE 100ML": 15,
    "CALVIN KLEIN EUPHORIA EDP 50ML": 10,
    "BURBERRY HER LONDON DREAM EDP 100ML": 8,
  });
  const [repricingRunning, setRepricingRunning] = useState(false);
  const [repricingComplete, setRepricingComplete] = useState(false);

  // Use the dummy array for now, replace with API data later
  const repricingSkus = useMemo(() => DUMMY_SKU_DATA, []);

  const repricingResults = useMemo(() => {
    return repricingSkus.map((item) => {
      const discount = repricingDiscounts[item.sku] || 0;
      const newPrice = item.currentPrice * (1 - discount / 100);
      const oldMargin = ((item.currentPrice - item.costPrice) / item.currentPrice) * 100;
      const newMargin = ((newPrice - item.costPrice) / newPrice) * 100;
      const projectedSellThrough = Math.min(100, 40 + discount * 3.5);
      const unitsSold = Math.round(item.stock * (projectedSellThrough / 100));
      const recoveredRevenue = unitsSold * newPrice;
      const currentStagnantValue = item.stock * item.currentPrice;
      return {
        ...item,
        discount,
        newPrice,
        oldMargin,
        newMargin,
        projectedSellThrough,
        unitsSold,
        recoveredRevenue,
        currentStagnantValue,
      };
    });
  }, [repricingSkus, repricingDiscounts]);

  const totalRecovery = repricingResults.reduce((s, r) => s + r.recoveredRevenue, 0);
  const totalStagnant = repricingResults.reduce((s, r) => s + r.currentStagnantValue, 0);

  const handleRunSimulation = () => {
    setRepricingRunning(true);
    setRepricingComplete(false);
    setTimeout(() => {
      setRepricingRunning(false);
      setRepricingComplete(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      
      <div className="container mx-auto px-6 py-4 max-w-6xl">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            Inventory Repricing Simulation
          </h2>
          <Button
            variant={repricingComplete ? "outline" : "default"}
            size="sm"
            className="gap-2"
            onClick={handleRunSimulation}
            disabled={repricingRunning}
          >
            <RefreshCw className={cn("w-4 h-4", repricingRunning && "animate-spin")} />
            {repricingRunning ? "Simulating..." : repricingComplete ? "Re-run Simulation" : "Run Simulation"}
          </Button>
        </div>

        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-6">
            Adjust discount percentages for aging inventory SKUs to simulate revenue recovery and margin impact.
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Stagnant Inventory Value</p>
                <p className="text-2xl font-bold text-foreground">${(totalStagnant / 1000).toFixed(0)}K</p>
                <p className="text-xs text-muted-foreground mt-1">At current pricing</p>
              </CardContent>
            </Card>
            <Card className={cn("border-l-4", repricingComplete ? "border-l-emerald-500" : "border-l-muted")}>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Projected Recovery</p>
                <p className={cn("text-2xl font-bold", repricingComplete ? "text-emerald-600" : "text-muted-foreground")}>
                  {repricingComplete ? `$${(totalRecovery / 1000).toFixed(0)}K` : "—"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">After repricing</p>
              </CardContent>
            </Card>
            <Card className={cn("border-l-4", repricingComplete ? "border-l-primary" : "border-l-muted")}>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Recovery Rate</p>
                <p className={cn("text-2xl font-bold", repricingComplete ? "text-primary" : "text-muted-foreground")}>
                  {repricingComplete ? `${((totalRecovery / totalStagnant) * 100).toFixed(0)}%` : "—"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Of stagnant value</p>
              </CardContent>
            </Card>
          </div>

          {/* SKU Repricing Controls */}
          <div className="space-y-4">
            {repricingResults.map((item) => (
              <Card key={item.sku} className="p-4 border">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* SKU Info */}
                  <div className="lg:col-span-3">
                    <p className="font-medium text-sm">{item.sku}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.stock} units • {item.ageDays}d avg age
                    </p>
                  </div>

                  {/* Discount Slider */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground whitespace-nowrap">Discount</span>
                      <Slider
                        value={[item.discount]}
                        onValueChange={(val) =>
                          setRepricingDiscounts((prev) => ({ ...prev, [item.sku]: val[0] }))
                        }
                        max={40}
                        min={0}
                        step={1}
                        className="flex-1"
                      />
                      <Badge variant="outline" className="min-w-[3rem] justify-center">
                        {item.discount}%
                      </Badge>
                    </div>
                  </div>

                  {/* Price Comparison */}
                  <div className="lg:col-span-2 text-center">
                    <p className="text-xs text-muted-foreground">Price</p>
                    <p className="text-sm">
                      <span className="line-through text-muted-foreground">${item.currentPrice}</span>
                      {" → "}
                      <span className="font-bold text-primary">${item.newPrice.toFixed(2)}</span>
                    </p>
                  </div>

                  {/* Margin Impact */}
                  <div className="lg:col-span-2 text-center">
                    <p className="text-xs text-muted-foreground">Margin</p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">{item.oldMargin.toFixed(0)}%</span>
                      {" → "}
                      <span
                        className={cn(
                          "font-bold",
                          item.newMargin >= 20
                            ? "text-emerald-600"
                            : item.newMargin >= 10
                            ? "text-amber-600"
                            : "text-destructive"
                        )}
                      >
                        {item.newMargin.toFixed(0)}%
                      </span>
                    </p>
                  </div>

                  {/* Projected Sell-Through */}
                  <div className="lg:col-span-2 text-center">
                    {repricingComplete ? (
                      <>
                        <p className="text-xs text-muted-foreground">Sell-Through</p>
                        <div className="flex items-center gap-2 justify-center">
                          <Progress
                            value={item.projectedSellThrough}
                            className="h-2 w-16 bg-muted [&>div]:bg-emerald-500"
                          />
                          <span className="text-sm font-bold text-emerald-600">
                            {item.projectedSellThrough.toFixed(0)}%
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{item.unitsSold} units</p>
                      </>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">Run simulation</p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Recommendation */}
          {repricingComplete && (
            <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm mb-1">StratSync Recommendation</h3>
                  <p className="text-sm text-muted-foreground">
                    Repricing {repricingResults.length} aging SKUs at the configured discounts projects
                    <span className="font-bold text-foreground">
                      {" "}
                      ${(totalRecovery / 1000).toFixed(0)}K
                    </span>{" "}
                    in recovered revenue with an average sell-through of{" "}
                    <span className="font-bold text-foreground">
                      {(
                        repricingResults.reduce((s, r) => s + r.projectedSellThrough, 0) /
                        repricingResults.length
                      ).toFixed(0)}
                      %
                    </span>
                    . Consider creating clearance offers for the highest-aged items first.
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm">Create Clearance Offers</Button>
                    <Button size="sm" variant="outline">
                      Export Pricing Plan
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default InventoryRepricing;
