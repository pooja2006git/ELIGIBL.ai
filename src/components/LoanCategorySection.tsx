import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { mockLoanProducts } from '../utils/mockLoanProducts';

interface LoanProduct {
  id: string;
  product_name: string;
  description: string;
  bank_name: string;
  interest_rate: number;
  min_amount: number;
  max_amount: number;
  tenure_months: number;
}

interface LoanCategorySectionProps {
  onComplete: (data: { category: string; bank: string; product: LoanProduct }) => void;
}

const CATEGORIES = ['Student Loan', 'Home Loan', 'Vehicle Loan', 'Personal Loan'];

export default function LoanCategorySection({ onComplete }: LoanCategorySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<LoanProduct[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<LoanProduct | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      fetchProducts(selectedCategory);
    }
  }, [selectedCategory]);

  const fetchProducts = (category: string) => {
    setLoading(true);
    // Simulate async loading
    setTimeout(() => {
      const filteredProducts = mockLoanProducts
        .filter((product) => product.category === category)
        .sort((a, b) => a.bank_name.localeCompare(b.bank_name));
      
      setProducts(filteredProducts);
      setSelectedProduct(null);
      setLoading(false);
    }, 300);
  };

  const handleCheckEligibility = () => {
    if (selectedProduct) {
      onComplete({
        category: selectedCategory!,
        bank: selectedProduct.bank_name,
        product: selectedProduct,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 mb-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Loan Category & Bank Options</h2>
        <p className="text-gray-600">Select a loan category to view available products</p>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Loan Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`p-4 rounded-lg border-2 transition-all transform hover:scale-105 ${
                selectedCategory === category
                  ? 'border-blue-600 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-gray-50 hover:border-blue-300'
              }`}
            >
              <p className="font-semibold text-gray-900">{category}</p>
              <p className="text-sm text-gray-600 mt-1">View available options</p>
            </button>
          ))}
        </div>
      </div>

      {selectedCategory && (
        <div className="mb-8 pb-8 border-t-2 border-blue-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 mt-6">Available Products</h3>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-2">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <p className="text-gray-600">No products available for this category.</p>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`p-5 rounded-lg border-2 cursor-pointer transition-all transform hover:scale-102 ${
                    selectedProduct?.id === product.id
                      ? 'border-blue-600 bg-blue-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                          {product.bank_name}
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-900">{product.product_name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{product.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600">Interest Rate</p>
                          <p className="font-semibold text-blue-600">{product.interest_rate}%</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600">Tenure</p>
                          <p className="font-semibold text-blue-600">{product.tenure_months} months</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600">Min Amount</p>
                          <p className="font-semibold text-blue-600">₹{(product.min_amount / 100000).toFixed(1)}L</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600">Max Amount</p>
                          <p className="font-semibold text-blue-600">₹{(product.max_amount / 100000).toFixed(1)}L</p>
                        </div>
                      </div>
                    </div>

                    {selectedProduct?.id === product.id && (
                      <div className="ml-4 text-blue-600">
                        <div className="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {selectedCategory && (
        <div className="flex justify-end">
          <button
            onClick={handleCheckEligibility}
            disabled={!selectedProduct}
            className={`px-8 py-3 rounded-lg font-semibold text-white transition-all transform flex items-center gap-2 ${
              selectedProduct
                ? 'bg-blue-600 hover:bg-blue-700 hover:scale-105'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Check Eligibility
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
