import { test } from '@playwright/test';
import { expectTypeOf } from 'expect-type';

test('works', () => expectTypeOf('foo').toEqualTypeOf<string>());
