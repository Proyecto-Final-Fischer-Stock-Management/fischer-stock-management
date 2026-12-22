import { CreateStock, ModifyStock } from "./automaticRepository.js";

export async function SCreationProcess(
  productId,
  sectorId,
  minimumStock,
  actualStock,
  unitsPerCage,
) {
  const stock = await CreateStock(
    productId,
    sectorId,
    minimumStock,
    actualStock,
    unitsPerCage,
  );
  return { stock };
}

export async function SModificationProcess(
  productId,
  sectorId,
  minimumStock,
  actualStock,
  unitsPerCage,
) {
  const result = await ModifyStock(
    productId,
    sectorId,
    minimumStock,
    actualStock,
    unitsPerCage,
  );
}
