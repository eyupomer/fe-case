// lib/utils/calculateScores.ts
import { CustomerData, CustomerWithScores } from '@/types';

/**
 * Bir diziyi yüzdelik dilimlere (quantiles) bölerek score hesaplar
 * En düşük %20 = 1, %20-40 = 2, %40-60 = 3, %60-80 = 4, %80-100 = 5
 * 
 * @param values - Normalize edilecek değerler
 * @param value - Hesaplanacak değer
 * @returns 1-5 arası score
 */
function calculateQuantileScore(values: number[], value: number): number {
  // Değerleri küçükten büyüğe sırala
  const sortedValues = [...values].sort((a, b) => a - b);
  
  // Eğer dizide sadece 1 değer varsa veya tüm değerler aynıysa
  if (sortedValues.length === 0) return 1;
  if (sortedValues[0] === sortedValues[sortedValues.length - 1]) return 3;
  
  // Yüzdelik dilimleri hesapla (20%, 40%, 60%, 80%)
  const quantiles = [
    sortedValues[Math.floor(sortedValues.length * 0.2)],
    sortedValues[Math.floor(sortedValues.length * 0.4)],
    sortedValues[Math.floor(sortedValues.length * 0.6)],
    sortedValues[Math.floor(sortedValues.length * 0.8)],
  ];
  
  // Değere göre score belirle
  if (value <= quantiles[0]) return 1;
  if (value <= quantiles[1]) return 2;
  if (value <= quantiles[2]) return 3;
  if (value <= quantiles[3]) return 4;
  return 5;
}

/**
 * Tüm müşteri verilerini alır ve her birine frequencyScore ve monetaryScore ekler
 * 
 * @param customers - Normalize edilecek müşteri verileri
 * @returns Score'ları eklenmiş müşteri verileri
 */
export function calculateCustomerScores(
  customers: CustomerData[]
): CustomerWithScores[] {
  // Tüm frequency ve monetary değerlerini ayrı dizilere çıkar
  const frequencyValues = customers.map((c) => c.frequency);
  const monetaryValues = customers.map((c) => c.monetary);
  
  // Her müşteri için score hesapla
  return customers.map((customer) => {
    const frequencyScore = calculateQuantileScore(
      frequencyValues,
      customer.frequency
    );
    const monetaryScore = calculateQuantileScore(
      monetaryValues,
      customer.monetary
    );
    
    return {
      ...customer,
      frequencyScore,
      monetaryScore,
      x: frequencyScore, // Grid x koordinatı
      y: monetaryScore,  // Grid y koordinatı
    };
  });
}

/**
 * Müşterileri grid hücrelerine göre gruplar
 * 
 * @param customers - Gruplanacak müşteriler
 * @returns Grid koordinatlarına göre gruplanmış müşteriler
 * Örnek: { "1-2": [customer1, customer2], "3-4": [customer3] }
 */
export function groupCustomersByGrid(
  customers: CustomerWithScores[]
): Record<string, CustomerWithScores[]> {
  const grid: Record<string, CustomerWithScores[]> = {};
  
  customers.forEach((customer) => {
    const key = `${customer.x}-${customer.y}`;
    if (!grid[key]) {
      grid[key] = [];
    }
    grid[key].push(customer);
  });
  
  return grid;
}