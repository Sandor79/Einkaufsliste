import {Router, Request, Response} from 'express'
import {ShoppingItemService} from "./items.service";
import {ShoppingItemResponse} from "./items.interface";

// helper funktion
const responseHandler = (res: Response, result: ShoppingItemResponse) => {
  if ("errors" in result && result?.errors) {
    return res.status(500).json({message: result.errors.message});
  }
  return res.status(200).json({
    data: result,
    success: true
  });
}

const router = Router()

// define routes
router.route('/').get(async (req: Request, res: Response) => {
  const result = await ShoppingItemService.getAll();
  return responseHandler(res, result);
})

router.route('/:id').get(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ShoppingItemService.findUnique(id);

  return responseHandler(res, result);
})

router.route('/').post(async (req: Request, res: Response) => {
  const {name} = req.body;
  const result = await ShoppingItemService.create(name);

  console.log({result});

  return responseHandler(res, result);
})

router.route('/:id').put(async (req: Request, res: Response) => {
  const id = req.params.id;
  const {bought} = req.body;
  const result = await ShoppingItemService.update(id, {bought: bought as unknown as boolean});

  return responseHandler(res, result);
})

router.route('/:id').delete(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await ShoppingItemService.delete(id);

  return responseHandler(res, result);
})

export const ShoppingItemRouter = router