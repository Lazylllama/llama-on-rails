// Import and register all your controllers here.
// This file is the Stimulus manifest. When using a bundler, controllers must
// be imported and registered explicitly (no runtime eager loading).

import { application } from "./application"

import HelloController from "./hello_controller"
application.register("hello", HelloController)
