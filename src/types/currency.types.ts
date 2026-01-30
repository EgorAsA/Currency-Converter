export interface CurrencyRate {
    [currency: string]: number;
}

export interface CurrencyData {
    base: string;
    rates: CurrencyRate;
    timestamp: number;
}

export interface Conversion {
    id: string;
    from: string;
    to: string;
    amount: number;
    result: number;
    rate: number;
    timestamp: number;
}

export interface FavoritePair {
    id: string;
    from: string;
    to: string;
}

export interface CurrencySelectorProps {
    label: string;
    value: string;
    onChange: (currency: string) => void;
    excludeCurrency?: string;
}

export interface ConversionHistoryProps {
    conversions: Conversion[];
    onClear: () => void;
    onRemove?: (id: string) => void;
}

export interface FavoritesListProps {
    favorites: FavoritePair[];
    onSelect: (pair: FavoritePair) => void;
    onRemove: (id: string) => void;
}