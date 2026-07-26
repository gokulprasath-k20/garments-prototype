import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../types/product';

export interface EnquiryContextType {
  isOpen: boolean;
  selectedProduct: Product | null;
  openEnquiry: (product?: Product) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

const defaultEnquiryContext: EnquiryContextType = {
  isOpen: false,
  selectedProduct: null,
  openEnquiry: () => {},
  closeEnquiry: () => {},
};

export const EnquiryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openEnquiry = (product?: Product) => {
    setSelectedProduct(product || null);
    setIsOpen(true);
  };

  const closeEnquiry = () => {
    setIsOpen(false);
    setSelectedProduct(null);
  };

  return (
    <EnquiryContext.Provider value={{ isOpen, selectedProduct, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = (): EnquiryContextType => {
  const context = useContext(EnquiryContext);
  return context || defaultEnquiryContext;
};
