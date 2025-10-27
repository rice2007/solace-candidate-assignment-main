import {AdvocateService} from "@/app/api/advocates/AdvocateService";

/*
  Functions as a controller for the Advocate Service
 */
export async function GET() {
  // Uncomment this line to use a database
  // const data = await db.select().from(advocates);

  return await AdvocateService.getAdvocates();

}

//Mock of getting data with pagination
export async function GETPaginated(pageOffset: number) {
  await AdvocateService.getAdvocatesByPage(pageOffset);
}

export async function GETByAllFieldsSearch(searchTerm: string) {
  await AdvocateService.getAdvocatesFullSearch(searchTerm);
}

