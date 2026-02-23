import { CLS_ID, ClsService } from 'nestjs-cls';
import { Injectable } from '@nestjs/common';
import { IContextStorage } from './interfaces';

@Injectable()
export class ContextStorageService implements IContextStorage {
  constructor(private readonly cls: ClsService) {}

  run<T>(callback: () => Promise<T>): Promise<T> {
    return this.cls.run(() => {
      return callback();
    });
  }

  get<T>(key: string): T | undefined {
    return this.cls.get(key);
  }

  set<T = any>(key: string, value: T): void {
    this.cls.set(key, value);
  }

  getContextId(): string {
    return this.cls.getId();
  }

  setContextId(id: string): void {
    this.cls.set(CLS_ID, id);
  }
}
