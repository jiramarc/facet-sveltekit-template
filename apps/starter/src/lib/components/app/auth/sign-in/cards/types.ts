export type FacetSetup = {
	appOrigin: string;
	redirectPath: string;
	redirectUri: string;
};

export type SignInState =
	| {
			kind: 'wrong-origin';
			preferredOrigin: string;
	  }
	| {
			kind: 'setup';
			setup: FacetSetup;
	  }
	| {
			kind: 'ready' | 'retry';
			returnTo: string;
			setup: FacetSetup;
	  };
