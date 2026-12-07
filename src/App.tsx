import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, NavTabId } from './components/Header';
import {
  InquiryModal,
  ProductDetailsModal,
  RecipeModal,
  ZestAiWidget,
} from './components/ModalsAndAssistant';
import { AboutContactTab } from './components/tabs/AboutContactTab';
import { BrandsTab } from './components/tabs/BrandsTab';
import { BrochureCombosTab } from './components/tabs/BrochureCombosTab';
import { DistributorTab } from './components/tabs/DistributorTab';
import { HomeTab } from './components/tabs/HomeTab';
import { ProductsTab } from './components/tabs/ProductsTab';
import { RecipesTab } from './components/tabs/RecipesTab';
import {
  BrandId,
  CategoryId,
  InquiryTopic,
  ProductItem,
  RecipeItem,
} from './data/catalog';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTabId>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeBrand, setActiveBrand] = useState<BrandId>('all');
  const [darkMode, setDarkMode] = useState(false);

  const [inquiryTopic, setInquiryTopic] = useState<InquiryTopic | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [activeRecipe, setActiveRecipe] = useState<RecipeItem | null>(null);
  const [zestOpen, setZestOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleSelectTab = (tab: NavTabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToProducts = (category: CategoryId = 'all', brand: BrandId = 'all') => {
    setActiveCategory(category);
    setActiveBrand(brand);
    setActiveTab('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-vanilla-cream text-light-on-surface transition-colors duration-200">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenInquiry={setInquiryTopic}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeTab
            onNavigateToProducts={handleNavigateToProducts}
            onNavigateTab={handleSelectTab}
            onOpenInquiry={setInquiryTopic}
            onOpenProductDetails={setSelectedProduct}
          />
        )}

        {activeTab === 'products' && (
          <ProductsTab
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            activeBrand={activeBrand}
            onSelectBrand={setActiveBrand}
            onOpenInquiry={setInquiryTopic}
            onOpenProductDetails={setSelectedProduct}
          />
        )}

        {activeTab === 'brands' && (
          <BrandsTab
            onNavigateToBrandProducts={(brand) => handleNavigateToProducts('all', brand)}
            onOpenInquiry={setInquiryTopic}
            onOpenProductDetails={setSelectedProduct}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipesTab
            onOpenRecipe={setActiveRecipe}
            onOpenInquiry={setInquiryTopic}
            onGoToProducts={() => handleNavigateToProducts('all', 'all')}
          />
        )}

        {activeTab === 'brochure' && (
          <BrochureCombosTab
            onSelectProduct={setSelectedProduct}
            onOpenInquiry={setInquiryTopic}
          />
        )}

        {activeTab === 'distributor' && <DistributorTab />}

        {activeTab === 'contact' && (
          <AboutContactTab
            onExploreProducts={() => handleNavigateToProducts('all', 'all')}
          />
        )}
      </main>

      <Footer />

      {/* Persistent ZestAI Voice & Kitchen Assistant across all 7 tabs */}
      <ZestAiWidget
        open={zestOpen}
        onToggle={() => setZestOpen((prev) => !prev)}
        onOpenInquiry={setInquiryTopic}
      />

      {/* Modals shared across all 7 tabs */}
      <InquiryModal topic={inquiryTopic} onClose={() => setInquiryTopic(null)} />
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenInquiry={setInquiryTopic}
      />
      <RecipeModal
        recipe={activeRecipe}
        onClose={() => setActiveRecipe(null)}
        onOpenInquiry={setInquiryTopic}
      />
    </div>
  );
}
