"""A tiny in-memory CRUD example so the kit runs end-to-end out of the box."""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/api/items", tags=["items"])


class Item(BaseModel):
    id: int
    name: str


_DB: list[Item] = [Item(id=1, name="first item")]


@router.get("")
def list_items() -> list[Item]:
    return _DB


@router.post("", status_code=201)
def create_item(name: str) -> Item:
    item = Item(id=(max((i.id for i in _DB), default=0) + 1), name=name)
    _DB.append(item)
    return item


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: int) -> None:
    global _DB
    if not any(i.id == item_id for i in _DB):
        raise HTTPException(status_code=404, detail="not found")
    _DB = [i for i in _DB if i.id != item_id]
