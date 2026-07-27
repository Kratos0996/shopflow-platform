export interface ProductEntityProps {
  id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  sku: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class ProductEntity {
  private readonly _id: string;
  private _name: string;
  private _description: string;
  private _price: number;
  private _stock: number;
  private _category: string;
  private _sku: string;
  private _isActive: boolean;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(props: ProductEntityProps) {
    this._id = props.id || crypto.randomUUID();
    this._name = props.name;
    this._description = props.description;
    this._price = props.price;
    this._stock = props.stock;
    this._category = props.category;
    this._sku = props.sku;
    this._isActive = props.isActive ?? true;
    this._createdAt = props.createdAt || new Date();
    this._updatedAt = props.updatedAt || new Date();
    this.validate();
  }

  private validate(): void {
    if (!this._name || this._name.length < 3) {
      throw new Error('Product name must be at least 3 characters');
    }
    if (this._price <= 0) {
      throw new Error('Product price must be greater than zero');
    }
    if (this._stock < 0) {
      throw new Error('Product stock cannot be negative');
    }
    if (!this._sku) {
      throw new Error('Product SKU is required');
    }
  }

  // Getters
  get id(): string { return this._id; }
  get name(): string { return this._name; }
  get description(): string { return this._description; }
  get price(): number { return this._price; }
  get stock(): number { return this._stock; }
  get category(): string { return this._category; }
  get sku(): string { return this._sku; }
  get isActive(): boolean { return this._isActive; }
  get createdAt(): Date { return this._createdAt; }
  get updatedAt(): Date { return this._updatedAt; }

  // Métodos de dominio
  updatePrice(newPrice: number): void {
    if (newPrice <= 0) throw new Error('Price must be greater than zero');
    this._price = newPrice;
    this._updatedAt = new Date();
  }

  addStock(quantity: number): void {
    if (quantity <= 0) throw new Error('Quantity must be positive');
    this._stock += quantity;
    this._updatedAt = new Date();
  }

  removeStock(quantity: number): void {
    if (quantity <= 0) throw new Error('Quantity must be positive');
    if (quantity > this._stock) throw new Error('Insufficient stock');
    this._stock -= quantity;
    this._updatedAt = new Date();
  }

  deactivate(): void {
    this._isActive = false;
    this._updatedAt = new Date();
  }

  activate(): void {
    this._isActive = true;
    this._updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this._id,
      name: this._name,
      description: this._description,
      price: this._price,
      stock: this._stock,
      category: this._category,
      sku: this._sku,
      isActive: this._isActive,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
