import { propertiesReader, Reader } from 'properties-reader';
import * as path from 'path';

export class ConfigManager {
    private static instance: ConfigManager;
    private properties: Reader;

    // Private constructor prevents direct instantiation with `new`
    private constructor() {
        //const filePath = path.resolve(__dirname, '../config/config.properties');
        //const filePath = path.join(process.cwd(), '../../config/test_automation.properties');
        const env = process.env.ENVIRONMENT || 'dev';
        const filePath = path.join(process.cwd(), 'config', '/test_automation.properties');
        this.properties = propertiesReader({
            sourceFile: filePath,
            encoding: 'utf-8',
        });
    }

    // Global access point
    public static getInstance(): ConfigManager {
        if (!ConfigManager.instance) {
            ConfigManager.instance = new ConfigManager();
        }
        return ConfigManager.instance;
    }

    public getString(key: string): string {
        const value = this.properties.get(key);
        if (value === null || value === undefined) {
            throw new Error(`Configuration key "${key}" not found in config.properties`);
        }
        return String(value);
    }

    public getNumber(key: string): number {
        return Number(this.getString(key));
    }
}
