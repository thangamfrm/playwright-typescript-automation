//import { test as base, expect } from '@playwright/test';
import { mergeTests, test as base} from '@playwright/test';

import { HomePage } from '../../pages/aws-secret-agent-shop/HomePage';
import { ShoppingCartReviewPage } from '../../pages/aws-secret-agent-shop/ShoppingCartReviewPage';
import { ShippingMethodPage } from '../../pages/aws-secret-agent-shop/ShippingMethodPage';
import { ShippingAddressPage } from '../../pages/aws-secret-agent-shop/ShippingAddressPage'
import { BillingPage } from '../../pages/aws-secret-agent-shop/BillingPage'
import { OrderSummaryPage } from '../../pages/aws-secret-agent-shop/OrderSummaryPage'
import { GadgetRepositoryPage } from '../../pages/aws-secret-agent-shop/GadgetRepositoryPage'
import { TopologyPage } from '../../pages/aws-secret-agent-shop/TopologyPage'

// Define the TypeScript types for your custom properties
export type TestOptions = {
    awsSecretAgentShopBaseUrl: string;
};

type AWSSecretAgentShopFixture = {
    homePage: HomePage;
    gadgetRepositoryPage: GadgetRepositoryPage;
    shoppingCartReviewPage: ShoppingCartReviewPage;
    shippingAddressPage: ShippingAddressPage;
    shippingMethodPage: ShippingMethodPage;
    billingPage: BillingPage;
    orderSummaryPage: OrderSummaryPage;
    topologyPage: TopologyPage;
};

export const pageFixtures = base.extend<AWSSecretAgentShopFixture>({
    page: async ({ page }, use) => {
        await use(page);
    },
});

// Extend base test and register the properties as options
export const testOption = base.extend<TestOptions>({
   awsSecretAgentShopBaseUrl: ['http://localhost:8888', { option: true }]
});

// Merge multiple extended tests into one
export const test = mergeTests(pageFixtures, testOption);

export { expect } from '@playwright/test';