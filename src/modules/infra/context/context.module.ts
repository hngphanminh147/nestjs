import { DynamicModule, Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { IDynamicContextModuleOptions } from './interfaces';
import { CONTEXT_STORAGE_KEY } from './context.constant';
import { ContextStorageService } from './context-storage.service';

@Module({})
export class DynamicContextModule {
  static registerAsync(options?: IDynamicContextModuleOptions): DynamicModule {
    const { isGlobal } = options ?? { isGlobal: true };
    return {
      module: DynamicContextModule,
      imports: [
        ClsModule.forRoot({
          global: true,
          middleware: { mount: false },
        }),
      ],
      providers: [{ provide: CONTEXT_STORAGE_KEY, useClass: ContextStorageService }],
      exports: [CONTEXT_STORAGE_KEY],
      global: isGlobal,
    };
  }
}
