// ======================= TASK 1 =======================
type ItemID = number | string;
type ItemCategory = "electronics" | "books" | "personal";

enum ItemStatus {
  Lost,
  Found,
  Returned,
}

const annotated: string = "annotated";
const inferred = "inferred";

// ======================= TASK 2 =======================

interface LostItem {
  id: ItemID;
  name: string;
  category: ItemCategory;
  status: ItemStatus;
  description?: string;
  readonly reportedAt: Date;
}

const lostItem1: LostItem = {
  id: "1",
  name: "keychain",
  category: "personal",
  status: ItemStatus.Lost,
  reportedAt: new Date(),
};

const lostItem2: LostItem = {
  id: 2,
  name: "phone",
  category: "electronics",
  status: ItemStatus.Found,
  reportedAt: new Date(),
};

// ======================= TASK 3 =======================

function reportItem(
  name: string,
  category: ItemCategory,
  id: ItemID,
  status: ItemStatus = ItemStatus.Lost,
): LostItem {
  const item: LostItem = {
    id,
    name,
    category,
    status,
    reportedAt: new Date(),
  };
  return item;
}

function findItem(items: LostItem[], id: ItemID): LostItem | undefined {
  const item = items.find((item) => item.id == id);
  return item;
}

// ======================= TASK 4 =======================

const items: LostItem[] = [lostItem1, lostItem2];

const llocation: readonly [string, number] = ["building 1", 5];

console.log(`Item was lost in ${llocation[0]} inside of room ${llocation[1]}`);

// ======================= TASK 5 =======================

function unionTypeFunction(id: ItemID): void {
  if (typeof id === "string") {
    console.log("Id is a string");
  } else {
    console.log("Id is a number");
  }
}

// ======================= TASK 6 =======================

function wrapInResponse<T>(value: T): { success: boolean; data: T } {
  return {
    success: true,
    data: value,
  };
}

console.log(wrapInResponse(lostItem1));
console.log(wrapInResponse(items));

// ======================= TASK 7 =======================

const itemUpdate: Partial<LostItem> = {
  category: "personal",
};

function updateItem(item: LostItem, update: Partial<LostItem>): LostItem {
  return {
    ...item,
    ...update,
  };
}

console.log(updateItem(lostItem1, itemUpdate));

// ======================= TASK 8 =======================

class RescueTeam {
  readonly teamName: string = "Rescue Team";
  private reportedItems: LostItem[] = [];
  addLostItem(item: LostItem): void {
    this.reportedItems.push(item);
  }
  displayReportedItems(): void {
    this.reportedItems.forEach((item) => console.log(item));
  }
}

// ======================= BONUS =======================

const unknownVariable: unknown = "hello";

if (typeof unknownVariable === "string") {
  unknownVariable.toUpperCase();
  console.log("Yay, I'm a string");
}
