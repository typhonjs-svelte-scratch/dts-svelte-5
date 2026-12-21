import type { Snippet } from 'svelte';

/**
 * A test type alias.
 */
export type TypeAlias = {
   /**
    * Some bar parameter.
    */
   bar?: boolean;
}

/**
 * AccessorsTrue props
 */
export type AccessorsTrueProps = {
   thing?: string;
   typeAlias?: TypeAlias;
   children?: Snippet;
}

/**
 * TJSTest Props
 */
export type TJSTestProps = {
   /**
    * Some info that has data over several lines.
    */
   thing?: string;

   /**
    * Test for import types.
    */
   importType?: TypeAlias;

   /**
    * Callback replacing the forwarded keydown event.
    */
   onkeydown?: (event: KeyboardEvent) => void;

   /**
    * Callback replacing the `test:foo:bar` component event.
    */
   onTestFooBar?: (detail: TypeAlias) => void;
}
